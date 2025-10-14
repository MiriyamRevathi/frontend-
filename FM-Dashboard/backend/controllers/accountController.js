const Account = require('../models/Account');

exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createAccount = async (req, res) => {
  try {
    const { name, type, balance } = req.body;
    const account = await Account.create({ user: req.user.id, name, type, balance });
    res.status(201).json(account);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
