const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    plaidAccountId: { type: String },
    name: { type: String, required: true },
    type: { type: String },
    subtype: { type: String },
    mask: { type: String },
    balance: { type: Number, default: 0 },
    institution: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Account', accountSchema);
