const router = require('express').Router();
const auth = require('../middleware/auth');
const { getAccounts, createAccount } = require('../controllers/accountController');

router.get('/', auth, getAccounts);
router.post('/', auth, createAccount);

module.exports = router;
