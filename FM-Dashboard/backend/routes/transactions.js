const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { authenticate } = require('../middleware/auth');
const { validateTransaction, validateTransactionUpdate } = require('../middleware/validation');

// @route   GET /api/transactions
// @desc    Get all transactions for user (with pagination and filters)
// @access  Private
router.get('/', authenticate, transactionController.getTransactions);

// @route   GET /api/transactions/analytics
// @desc    Get transaction analytics
// @access  Private
router.get('/analytics', authenticate, transactionController.getTransactionAnalytics);

// @route   GET /api/transactions/:id
// @desc    Get single transaction
// @access  Private
router.get('/:id', authenticate, transactionController.getTransaction);

// @route   POST /api/transactions
// @desc    Create new transaction
// @access  Private
router.post('/', authenticate, validateTransaction, transactionController.createTransaction);

// @route   PUT /api/transactions/:id
// @desc    Update transaction
// @access  Private
router.put('/:id', authenticate, validateTransactionUpdate, transactionController.updateTransaction);

// @route   DELETE /api/transactions/:id
// @desc    Delete transaction
// @access  Private
router.delete('/:id', authenticate, transactionController.deleteTransaction);

module.exports = router;