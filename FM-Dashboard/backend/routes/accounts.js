const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { authenticate } = require('../middleware/auth');
const { validateAccount, validateAccountUpdate } = require('../middleware/validation');

// @route   GET /api/accounts
// @desc    Get all accounts for user
// @access  Private
router.get('/', authenticate, accountController.getAccounts);

// @route   GET /api/accounts/summary
// @desc    Get account summary/statistics
// @access  Private
router.get('/summary', authenticate, accountController.getAccountSummary);

// @route   GET /api/accounts/:id
// @desc    Get single account
// @access  Private
router.get('/:id', authenticate, accountController.getAccount);

// @route   POST /api/accounts
// @desc    Create new account
// @access  Private
router.post('/', authenticate, validateAccount, accountController.createAccount);

// @route   PUT /api/accounts/:id
// @desc    Update account
// @access  Private
router.put('/:id', authenticate, validateAccountUpdate, accountController.updateAccount);

// @route   DELETE /api/accounts/:id
// @desc    Delete account (soft delete)
// @access  Private
router.delete('/:id', authenticate, accountController.deleteAccount);

module.exports = router;