const Account = require('../models/Account');

exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.user.id });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createAccount = async (req, res) => {
  try {
    const { name, type, balance, currency } = req.body;
    const account = await Account.create({ user: req.user.id, name, type, balance, currency });
    res.status(201).json(account);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
