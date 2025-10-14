import React, { useEffect, useState } from 'react';
import api from '../api/api';
import AccountCard from '../components/AccountCard';

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', type: 'other', balance: 0 });

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/accounts');
        setAccounts(res.data);
      } catch (e) {
        setError(e.response?.data?.message || 'Failed to fetch accounts');
      }
    }
    load();
  }, []);

  async function createAccount(e) {
    e.preventDefault();
    try {
      const res = await api.post('/accounts', form);
      setAccounts([res.data, ...accounts]);
      setForm({ name: '', type: 'other', balance: 0 });
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to create account');
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Accounts</h2>

      <form onSubmit={createAccount} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-4 gap-3">
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} />
        <select className="border p-2 rounded" value={form.type} onChange={(e)=>setForm({...form, type: e.target.value})}>
          <option value="checking">Checking</option>
          <option value="savings">Savings</option>
          <option value="credit">Credit</option>
          <option value="investment">Investment</option>
          <option value="other">Other</option>
        </select>
        <input className="border p-2 rounded" type="number" placeholder="Balance" value={form.balance} onChange={(e)=>setForm({...form, balance: Number(e.target.value)})} />
        <button className="bg-blue-600 text-white rounded px-3">Create</button>
      </form>

      {error && <div className="text-red-600">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {accounts.map((a) => (
          <AccountCard key={a._id} account={a} />
        ))}
      </div>
    </div>
  );
}
