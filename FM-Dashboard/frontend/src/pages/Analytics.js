import React, { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/api';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function Analytics() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    api.get('/transactions').then(res => setTransactions(res.data));
  }, []);

  const data = useMemo(() => {
    const totals = transactions.reduce((acc, t) => {
      const key = t.category || 'Uncategorized';
      const delta = t.type === 'expense' ? Math.abs(t.amount) : 0;
      acc[key] = (acc[key] || 0) + delta;
      return acc;
    }, {});
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto flex gap-6 mt-6 px-4">
        <Sidebar />
        <main className="flex-1 space-y-6">
          <h1 className="text-2xl font-semibold">Analytics</h1>
          <div className="bg-white border border-gray-100 rounded-lg p-6 h-96">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} fill="#8884d8" label>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>
    </div>
  );
}
