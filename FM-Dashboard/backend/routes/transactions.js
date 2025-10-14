const router = require('express').Router();
const auth = require('../middleware/auth');
const { getTransactions, createTransaction } = require('../controllers/transactionController');

router.get('/', auth, getTransactions);
router.post('/', auth, createTransaction);

module.exports = router;
