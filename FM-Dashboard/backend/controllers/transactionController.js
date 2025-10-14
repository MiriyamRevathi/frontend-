const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res) => {
  try {
    const { accountId } = req.query;
    const filter = { user: req.user.id };
    if (accountId) filter.account = accountId;

    const txs = await Transaction.find(filter)
      .populate('account', 'name type')
      .sort({ date: -1, createdAt: -1 });

    res.json(txs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTransaction = async (req, res) => {
  try {
    const { account, amount, type, category, date, description } = req.body;
    const tx = await Transaction.create({
      user: req.user.id,
      account,
      amount,
      type,
      category,
      date,
      description,
    });
    res.status(201).json(tx);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
