const { validationResult } = require('express-validator');
const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

// Get all transactions for user
exports.getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, category, accountId, startDate, endDate } = req.query;
    
    // Build query
    const query = { user: req.user.userId };
    
    if (type) query.type = type;
    if (category) query.category = category;
    if (accountId) query.account = accountId;
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(query)
      .populate('account', 'name type bankName')
      .populate('toAccount', 'name type bankName')
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Transaction.countDocuments(query);

    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalTransactions: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching transactions'
    });
  }
};

// Get single transaction
exports.getTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user.userId
    })
    .populate('account', 'name type bankName')
    .populate('toAccount', 'name type bankName');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      data: { transaction }
    });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching transaction'
    });
  }
};

// Create new transaction
exports.createTransaction = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { amount, type, category, description, date, account, toAccount, tags } = req.body;

    // Verify account belongs to user
    const userAccount = await Account.findOne({
      _id: account,
      user: req.user.userId,
      isActive: true
    });

    if (!userAccount) {
      return res.status(400).json({
        success: false,
        message: 'Invalid account'
      });
    }

    // For transfer transactions, verify toAccount
    if (type === 'transfer' && toAccount) {
      const userToAccount = await Account.findOne({
        _id: toAccount,
        user: req.user.userId,
        isActive: true
      });

      if (!userToAccount) {
        return res.status(400).json({
          success: false,
          message: 'Invalid destination account'
        });
      }
    }

    const transaction = new Transaction({
      amount,
      type,
      category,
      description,
      date: date || new Date(),
      account,
      toAccount: type === 'transfer' ? toAccount : undefined,
      user: req.user.userId,
      tags
    });

    await transaction.save();

    // Update account balance
    if (type === 'income') {
      userAccount.balance += amount;
    } else if (type === 'expense') {
      userAccount.balance -= amount;
    } else if (type === 'transfer' && toAccount) {
      userAccount.balance -= amount;
      const destinationAccount = await Account.findById(toAccount);
      destinationAccount.balance += amount;
      await destinationAccount.save();
    }

    await userAccount.save();

    // Populate the transaction before sending response
    await transaction.populate('account', 'name type bankName');
    if (transaction.toAccount) {
      await transaction.populate('toAccount', 'name type bankName');
    }

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      data: { transaction }
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating transaction'
    });
  }
};

// Update transaction
exports.updateTransaction = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { amount, type, category, description, date, tags } = req.body;

    const transaction = await Transaction.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId
      },
      {
        amount,
        type,
        category,
        description,
        date,
        tags
      },
      { new: true, runValidators: true }
    )
    .populate('account', 'name type bankName')
    .populate('toAccount', 'name type bankName');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      message: 'Transaction updated successfully',
      data: { transaction }
    });
  } catch (error) {
    console.error('Update transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating transaction'
    });
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting transaction'
    });
  }
};

// Get transaction analytics
exports.getTransactionAnalytics = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { period = '30d' } = req.query;

    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    
    switch (period) {
      case '7d':
        startDate.setDate(endDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(endDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(endDate.getDate() - 90);
        break;
      case '1y':
        startDate.setFullYear(endDate.getFullYear() - 1);
        break;
      default:
        startDate.setDate(endDate.getDate() - 30);
    }

    // Aggregate transactions
    const analytics = await Transaction.aggregate([
      {
        $match: {
          user: req.user.userId,
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            type: '$type',
            category: '$category'
          },
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.type',
          categories: {
            $push: {
              category: '$_id.category',
              amount: '$totalAmount',
              count: '$count'
            }
          },
          totalAmount: { $sum: '$totalAmount' },
          totalCount: { $sum: '$count' }
        }
      }
    ]);

    // Calculate monthly trends
    const monthlyTrends = await Transaction.aggregate([
      {
        $match: {
          user: req.user.userId,
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type'
          },
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        analytics,
        monthlyTrends,
        period,
        dateRange: { startDate, endDate }
      }
    });
  } catch (error) {
    console.error('Get transaction analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching analytics'
    });
  }
};