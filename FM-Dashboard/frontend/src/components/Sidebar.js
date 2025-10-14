import React from 'react';
import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => `block px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`;

export default function Sidebar() {
  return (
    <aside className="w-56 border-r border-gray-200 bg-white h-screen sticky top-0 p-4">
      <nav className="flex flex-col gap-1">
        <NavLink to="/" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/accounts" className={linkClass}>Accounts</NavLink>
        <NavLink to="/transactions" className={linkClass}>Transactions</NavLink>
        <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
      </nav>
    </aside>
  );
}
