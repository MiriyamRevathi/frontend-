import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../api/api';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/transactions')
      .then((res) => setTransactions(res.data))
      .catch((err) => setError(err?.response?.data?.message || 'Failed to fetch transactions'));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto flex gap-6 mt-6 px-4">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-semibold mb-4">Transactions</h1>
          {error && <div className="p-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded mb-3">{error}</div>}
          <div className="bg-white border border-gray-100 rounded-lg overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Date</th>
                  <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Account</th>
                  <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Type</th>
                  <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Category</th>
                  <th className="text-right text-sm font-medium text-gray-600 px-4 py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t._id} className="border-t">
                    <td className="px-4 py-2 text-sm">{new Date(t.date).toLocaleString()}</td>
                    <td className="px-4 py-2 text-sm">{t.account?.name || '—'}</td>
                    <td className="px-4 py-2 text-sm capitalize">{t.type}</td>
                    <td className="px-4 py-2 text-sm">{t.category || '—'}</td>
                    <td className={`px-4 py-2 text-sm text-right ${t.type === 'expense' ? 'text-red-600' : 'text-green-600'}`}>{t.type === 'expense' ? '-' : '+'}{t.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
