import React from 'react';

export default function AccountCard({ account }) {
  return (
    <div className="p-4 bg-white border border-gray-100 rounded-lg shadow-sm">
      <div className="text-gray-800 font-semibold">{account.name}</div>
      <div className="text-sm text-gray-500 capitalize">{account.type}</div>
      <div className="mt-2 text-2xl font-bold">{account.currency} {account.balance?.toLocaleString()}</div>
    </div>
  );
}
