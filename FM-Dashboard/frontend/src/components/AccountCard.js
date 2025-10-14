import React from 'react';

export default function AccountCard({ account }) {
  return (
    <div className="bg-white p-4 rounded shadow border">
      <div className="text-gray-500 text-sm">{account.type}</div>
      <div className="text-lg font-semibold">{account.name}</div>
      <div className="text-2xl mt-2">${account.balance?.toFixed(2)}</div>
    </div>
  );
}
