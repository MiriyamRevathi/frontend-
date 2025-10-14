import React, { useEffect, useState } from 'react';
import Chart from '../components/Chart';
import api from '../api/api';

export default function Dashboard() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/transactions');
        const byMonth = {};
        for (const t of res.data) {
          const date = new Date(t.date);
          const key = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
          const delta = t.type === 'expense' ? -t.amount : t.amount;
          byMonth[key] = (byMonth[key] || 0) + delta;
        }
        const rows = Object.entries(byMonth).sort(([a],[b]) => a.localeCompare(b)).map(([name, value]) => ({ name, value }));
        setChartData(rows);
      } catch (e) {
        // ignore if unauthorized
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Overview</h2>
      <Chart data={chartData} type="line" xKey="name" yKey="value" />
    </div>
  );
}
