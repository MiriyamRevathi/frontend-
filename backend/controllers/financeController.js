const User = require('../models/User');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const { categorizeTransaction } = require('../utils/categorize');
const { Configuration, PlaidApi, PlaidEnvironments } = require('plaid');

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

async function syncAccountsAndTransactions(userId) {
  const user = await User.findById(userId);
  if (!user?.plaid?.accessToken) return;
  const client = getPlaidClient();

  const accountsRes = await client.accountsGet({ access_token: user.plaid.accessToken });
  const accounts = accountsRes.data.accounts;

  for (const acc of accounts) {
    const doc = await Account.findOneAndUpdate(
      { user: userId, plaidAccountId: acc.account_id },
      {
        user: userId,
        plaidAccountId: acc.account_id,
        name: acc.name || acc.official_name || 'Account',
        type: acc.type,
        subtype: acc.subtype,
        mask: acc.mask,
        balance: acc.balances?.current || 0,
        institution: accountsRes.data.item?.institution_id || 'Unknown',
      },
      { upsert: true, new: true }
    );
  }

  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 3);
  const endDate = new Date();

  const txRes = await client.transactionsGet({
    access_token: user.plaid.accessToken,
    start_date: startDate.toISOString().slice(0, 10),
    end_date: endDate.toISOString().slice(0, 10),
    options: { count: 250, offset: 0 },
  });

  const accountsByPlaidId = Object.fromEntries(
    (await Account.find({ user: userId })).map(a => [a.plaidAccountId, a])
  );

  for (const tx of txRes.data.transactions) {
    const merchant = tx.merchant_name || tx.name || 'Unknown';
    const category = categorizeTransaction(merchant, tx.category?.[0] || 'Uncategorized');
    const account = accountsByPlaidId[tx.account_id];

    await Transaction.findOneAndUpdate(
      { user: userId, plaidTransactionId: tx.transaction_id },
      {
        user: userId,
        account: account?._id,
        plaidTransactionId: tx.transaction_id,
        date: new Date(tx.date),
        merchant,
        amount: Math.abs(tx.amount) * (tx.amount < 0 ? -1 : 1),
        category,
        isManual: false,
      },
      { upsert: true }
    );
  }
}

async function getAccounts(req, res) {
  try {
    await syncAccountsAndTransactions(req.user.userId);
    const accounts = await Account.find({ user: req.user.userId }).sort({ name: 1 });
    res.json(accounts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch accounts' });
  }
}

async function getTransactions(req, res) {
  try {
    await syncAccountsAndTransactions(req.user.userId);
    const transactions = await Transaction.find({ user: req.user.userId })
      .sort({ date: -1 })
      .limit(500);
    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
}

async function getSummary(req, res) {
  try {
    const userId = req.user.userId;

    const txs = await Transaction.find({ user: userId });
    const budgets = await Budget.find({ user: userId });

    const byCategory = {};
    const byMonth = {};

    for (const tx of txs) {
      const monthKey = `${tx.date.getFullYear()}-${String(tx.date.getMonth() + 1).padStart(2, '0')}`;
      byCategory[tx.category] = (byCategory[tx.category] || 0) + (tx.amount > 0 ? 0 : -tx.amount);
      byMonth[monthKey] = (byMonth[monthKey] || 0) + (tx.amount > 0 ? 0 : -tx.amount);
    }

    const budgetMap = Object.fromEntries(budgets.map(b => [b.category, b.monthlyLimit]));
    const categories = Object.keys(byCategory).map(cat => ({
      category: cat,
      spent: Number(byCategory[cat].toFixed(2)),
      budget: budgetMap[cat] || 0,
    }));

    const monthly = Object.keys(byMonth)
      .sort()
      .map(month => ({ month, spent: Number(byMonth[month].toFixed(2)) }));

    res.json({ categories, monthly });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to compute summary' });
  }
}

async function upsertBudget(req, res) {
  try {
    const { category, monthlyLimit } = req.body;
    if (!category || monthlyLimit == null) return res.status(400).json({ message: 'Missing fields' });
    const budget = await Budget.findOneAndUpdate(
      { user: req.user.userId, category },
      { user: req.user.userId, category, monthlyLimit },
      { upsert: true, new: true }
    );
    res.json(budget);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to save budget' });
  }
}

async function listBudgets(req, res) {
  try {
    const budgets = await Budget.find({ user: req.user.userId }).sort({ category: 1 });
    res.json(budgets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to list budgets' });
  }
}

async function addManualTransaction(req, res) {
  try {
    const { date, merchant, amount, category, accountId, notes } = req.body;
    if (!date || !amount) return res.status(400).json({ message: 'Missing required fields' });
    const tx = await Transaction.create({
      user: req.user.userId,
      account: accountId || undefined,
      date: new Date(date),
      merchant: merchant || 'Manual',
      amount: Number(amount),
      category: category || categorizeTransaction(merchant || ''),
      notes: notes || '',
      isManual: true,
    });
    res.status(201).json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add transaction' });
  }
}

async function updateTransaction(req, res) {
  try {
    const { id } = req.params;
    const { merchant, amount, category, notes, date } = req.body;
    const tx = await Transaction.findOneAndUpdate(
      { _id: id, user: req.user.userId },
      {
        ...(merchant != null ? { merchant } : {}),
        ...(amount != null ? { amount: Number(amount) } : {}),
        ...(category != null ? { category } : {}),
        ...(notes != null ? { notes } : {}),
        ...(date != null ? { date: new Date(date) } : {}),
      },
      { new: true }
    );
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update transaction' });
  }
}

async function deleteTransaction(req, res) {
  try {
    const { id } = req.params;
    const result = await Transaction.findOneAndDelete({ _id: id, user: req.user.userId });
    if (!result) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete transaction' });
  }
}

module.exports = {
  getAccounts,
  getTransactions,
  getSummary,
  upsertBudget,
  listBudgets,
  addManualTransaction,
  updateTransaction,
  deleteTransaction,
};
