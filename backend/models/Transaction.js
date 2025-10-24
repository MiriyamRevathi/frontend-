const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account' },
    plaidTransactionId: { type: String },
    date: { type: Date, required: true },
    merchant: { type: String },
    amount: { type: Number, required: true },
    category: { type: String, default: 'Uncategorized' },
    notes: { type: String },
    isManual: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
