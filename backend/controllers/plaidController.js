const { Configuration, PlaidApi, PlaidEnvironments } = require('plaid');
const User = require('../models/User');

function getPlaidClient() {
  const config = new Configuration({
    basePath: PlaidEnvironments[process.env.PLAID_ENV || 'sandbox'],
    baseOptions: {
      headers: {
        'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID || '',
        'PLAID-SECRET': process.env.PLAID_SECRET || '',
      },
    },
  });
  return new PlaidApi(config);
}

async function createLinkToken(req, res) {
  try {
    const client = getPlaidClient();
    const response = await client.linkTokenCreate({
      user: { client_user_id: String(req.user.userId) },
      client_name: 'PFM Dashboard',
      products: ['transactions'],
      country_codes: ['US'],
      language: 'en',
      redirect_uri: process.env.PLAID_REDIRECT_URI || undefined,
    });
    return res.json({ link_token: response.data.link_token });
  } catch (err) {
    console.error(err.response?.data || err.message);
    return res.status(500).json({ message: 'Plaid error creating link token' });
  }
}

async function exchangePublicToken(req, res) {
  try {
    const { public_token } = req.body;
    if (!public_token) return res.status(400).json({ message: 'Missing public_token' });
    const client = getPlaidClient();
    const exchange = await client.itemPublicTokenExchange({ public_token });
    const { access_token, item_id } = exchange.data;

    await User.findByIdAndUpdate(req.user.userId, {
      plaid: { accessToken: access_token, itemId: item_id },
    });
    return res.json({ success: true });
  } catch (err) {
    console.error(err.response?.data || err.message);
    return res.status(500).json({ message: 'Plaid error exchanging token' });
  }
}

module.exports = { createLinkToken, exchangePublicToken };
