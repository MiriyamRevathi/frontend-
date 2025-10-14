const { validationResult } = require('express-validator');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');

// Get all accounts for user
exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ 
      user: req.user.userId,
      isActive: true 
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { accounts }
    });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching accounts'
    });
  }
};

// Get single account
exports.getAccount = async (req, res) => {
  try {
    const account = await Account.findOne({
      _id: req.params.id,
      user: req.user.userId,
      isActive: true
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      data: { account }
    });
  } catch (error) {
    console.error('Get account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching account'
    });
  }
};

// Create new account
exports.createAccount = async (req, res) => {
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

    const { name, type, balance, accountNumber, bankName, description } = req.body;

    // Check if account number already exists
    const existingAccount = await Account.findOne({ accountNumber });
    if (existingAccount) {
      return res.status(400).json({
        success: false,
        message: 'Account number already exists'
      });
    }

    const account = new Account({
      name,
      type,
      balance: balance || 0,
      accountNumber,
      bankName,
      description,
      user: req.user.userId
    });

    await account.save();

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: { account }
    });
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating account'
    });
  }
};

// Update account
exports.updateAccount = async (req, res) => {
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

    const { name, type, balance, bankName, description } = req.body;

    const account = await Account.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
        isActive: true
      },
      {
        name,
        type,
        balance,
        bankName,
        description
      },
      { new: true, runValidators: true }
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      message: 'Account updated successfully',
      data: { account }
    });
  } catch (error) {
    console.error('Update account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating account'
    });
  }
};

// Delete account (soft delete)
exports.deleteAccount = async (req, res) => {
  try {
    const account = await Account.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
        isActive: true
      },
      { isActive: false },
      { new: true }
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found'
      });
    }

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting account'
    });
  }
};

// Get account summary/statistics
exports.getAccountSummary = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get all active accounts
    const accounts = await Account.find({ user: userId, isActive: true });

    // Calculate total balance by account type
    const summary = {
      totalBalance: 0,
      accountsByType: {},
      totalAccounts: accounts.length
    };

    accounts.forEach(account => {
      summary.totalBalance += account.balance;
      
      if (!summary.accountsByType[account.type]) {
        summary.accountsByType[account.type] = {
          count: 0,
          totalBalance: 0
        };
      }
      
      summary.accountsByType[account.type].count++;
      summary.accountsByType[account.type].totalBalance += account.balance;
    });

    res.json({
      success: true,
      data: { summary }
    });
  } catch (error) {
    console.error('Get account summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching account summary'
    });
  }
};