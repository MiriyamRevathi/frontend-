const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res) => {
  try {
    const { accountId } = req.query;
    const filter = { user: req.user.id };
    if (accountId) filter.account = accountId;
    const txns = await Transaction.find(filter).sort({ date: -1 }).populate('account');
    res.json(txns);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createTransaction = async (req, res) => {
  try {
    const { account, amount, type, category, date, description } = req.body;
    const txn = await Transaction.create({ user: req.user.id, account, amount, type, category, date, description });
    res.status(201).json(txn);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
