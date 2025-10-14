const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['income', 'expense', 'transfer'], required: true },
    category: { type: String },
    date: { type: Date, default: Date.now },
    description: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
