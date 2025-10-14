import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-gray-200 ${isActive ? 'bg-gray-200 font-semibold' : ''}`;

  return (
    <aside className="w-56 bg-white border-r min-h-screen p-4">
      <nav className="space-y-1">
        <NavLink to="/" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/accounts" className={linkClass}>Accounts</NavLink>
        <NavLink to="/transactions" className={linkClass}>Transactions</NavLink>
        <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
        <NavLink to="/login" className={linkClass}>Login</NavLink>
        <NavLink to="/register" className={linkClass}>Register</NavLink>
      </nav>
    </aside>
  );
}
