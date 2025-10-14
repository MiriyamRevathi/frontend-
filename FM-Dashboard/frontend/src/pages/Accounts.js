import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import AccountCard from '../components/AccountCard';
import api from '../api/api';

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('checking');
  const [balance, setBalance] = useState('');
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    api.get('/accounts').then(res => setAccounts(res.data));
  }, []);

  const addAccount = async (e) => {
    e.preventDefault();
    const payload = { name, type, balance: Number(balance || 0), currency };
    const res = await api.post('/accounts', payload);
    setAccounts((prev) => [res.data, ...prev]);
    setName('');
    setType('checking');
    setBalance('');
    setCurrency('USD');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto flex gap-6 mt-6 px-4">
        <Sidebar />
        <main className="flex-1 space-y-6">
          <h1 className="text-2xl font-semibold">Accounts</h1>

          <form onSubmit={addAccount} className="bg-white p-4 border border-gray-100 rounded-lg grid sm:grid-cols-5 gap-3">
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="border rounded px-3 py-2" required />
            <select value={type} onChange={(e)=>setType(e.target.value)} className="border rounded px-3 py-2">
              <option value="checking">Checking</option>
              <option value="savings">Savings</option>
              <option value="credit">Credit</option>
              <option value="investment">Investment</option>
              <option value="other">Other</option>
            </select>
            <input value={balance} onChange={(e)=>setBalance(e.target.value)} type="number" placeholder="Balance" className="border rounded px-3 py-2" />
            <input value={currency} onChange={(e)=>setCurrency(e.target.value)} placeholder="Currency" className="border rounded px-3 py-2" />
            <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-3 py-2">Add</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {accounts.map((a) => <AccountCard key={a._id} account={a} />)}
          </div>
        </main>
      </div>
    </div>
  );
}
