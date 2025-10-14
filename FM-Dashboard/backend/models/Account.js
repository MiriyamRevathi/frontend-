const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Account name is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Account type is required'],
    enum: ['checking', 'savings', 'credit', 'investment', 'loan'],
    default: 'checking'
  },
  balance: {
    type: Number,
    required: [true, 'Balance is required'],
    default: 0
  },
  currency: {
    type: String,
    default: 'USD',
    uppercase: true
  },
  accountNumber: {
    type: String,
    required: [true, 'Account number is required'],
    unique: true
  },
  bankName: {
    type: String,
    required: [true, 'Bank name is required'],
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for faster queries
accountSchema.index({ user: 1, isActive: 1 });
accountSchema.index({ accountNumber: 1 });

module.exports = mongoose.model('Account', accountSchema);