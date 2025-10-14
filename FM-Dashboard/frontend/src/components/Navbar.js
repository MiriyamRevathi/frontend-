import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, setToken, setUser } = useAuth();
  const navigate = useNavigate();

  function logout() {
    setToken(null);
    setUser(null);
    navigate('/login');
  }

  return (
    <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-semibold">FM-Dashboard</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">{user ? user.name : 'Guest'}</span>
        {user && (
          <button className="px-3 py-1 bg-gray-800 text-white rounded" onClick={logout}>Logout</button>
        )}
      </div>
    </header>
  );
}
