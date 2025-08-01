import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Navbar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 shadow-md flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold">
        <Link to="/">MyApp</Link>
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-6">
        <li>
          <Link to="/" className="hover:text-blue-400 transition">Dashboard</Link>
        </li>

        {token ? (
          <>
            <li>
              <Link to="/profile" className="hover:text-blue-400 transition">Profile</Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/signup" className="hover:text-blue-400 transition">Signup</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-blue-400 transition">Login</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
