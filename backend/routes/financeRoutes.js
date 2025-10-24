const router = require('express').Router();
const { authMiddleware } = require('../utils/jwt');
const {
  getAccounts,
  getTransactions,
  getSummary,
  upsertBudget,
  listBudgets,
  addManualTransaction,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/financeController');

router.get('/accounts', authMiddleware, getAccounts);
router.get('/transactions', authMiddleware, getTransactions);
router.get('/summary', authMiddleware, getSummary);

router.get('/budgets', authMiddleware, listBudgets);
router.post('/budgets', authMiddleware, upsertBudget);

router.post('/transactions', authMiddleware, addManualTransaction);
router.put('/transactions/:id', authMiddleware, updateTransaction);
router.delete('/transactions/:id', authMiddleware, deleteTransaction);

module.exports = router;
