import React, { useEffect, useState } from 'react';
import Chart from '../components/Chart';
import api from '../api/api';

export default function Analytics() {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/transactions');
        const totals = {};
        for (const t of res.data) {
          const key = t.category || 'general';
          const delta = t.type === 'expense' ? -t.amount : t.amount;
          totals[key] = (totals[key] || 0) + delta;
        }
        const rows = Object.entries(totals).map(([name, value]) => ({ name, value }));
        setCategoryData(rows);
      } catch (e) {
        // ignore if unauthorized
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Analytics</h2>
      <Chart data={categoryData} type="bar" xKey="name" yKey="value" />
    </div>
  );
}
