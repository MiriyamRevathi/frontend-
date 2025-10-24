const router = require('express').Router();
const { authMiddleware } = require('../utils/jwt');
const { createLinkToken, exchangePublicToken } = require('../controllers/plaidController');

router.post('/link_token', authMiddleware, createLinkToken);
router.post('/exchange_token', authMiddleware, exchangePublicToken);

module.exports = router;
