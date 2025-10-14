import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Chart from '../components/Chart';
import api from '../api/api';

export default function Dashboard() {
  const [chartData, setChartData] = useState([]);
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    api.get('/accounts').then(res => setAccounts(res.data)).catch(() => setAccounts([]));
    api.get('/transactions').then(res => {
      // Aggregate totals by date for a simple chart
      const byDate = res.data.reduce((acc, t) => {
        const key = new Date(t.date).toLocaleDateString();
        acc[key] = (acc[key] || 0) + (t.type === 'expense' ? -t.amount : t.amount);
        return acc;
      }, {});
      const data = Object.entries(byDate).sort((a,b) => new Date(a[0]) - new Date(b[0])).map(([name, value]) => ({ name, value }));
      setChartData(data);
    }).catch(() => setChartData([]));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto flex gap-6 mt-6 px-4">
        <Sidebar />
        <main className="flex-1 space-y-6">
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <Chart data={chartData} />
          <section>
            <h2 className="text-lg font-semibold mb-3">Accounts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {accounts.map(a => (
                <div key={a._id} className="p-4 bg-white border border-gray-100 rounded-lg">
                  <div className="font-medium">{a.name}</div>
                  <div className="text-sm text-gray-500">{a.type}</div>
                  <div className="mt-2 text-xl font-bold">{a.currency} {a.balance?.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
