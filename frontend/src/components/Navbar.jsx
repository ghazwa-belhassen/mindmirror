import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
const Navbar = ({ token }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const links = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Add Mood', path: '/mood' },
    { name: 'Mood History', path: '/moods' },
    { name: 'Recommendations', path: '/recommendations' },

  ];
  const isActive = (path) => location.pathname === path;
  return (
    <nav className="bg-indigo-600 text-white px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">MindMirror</h1>
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          {token &&
            links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-indigo-300 transition ${
                  isActive(link.path) ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          {!token && (
            <>
              <Link
                to="/login"
                className={`hover:text-indigo-300 transition ${
                  isActive('/login') ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={`hover:text-indigo-300 transition ${
                  isActive('/signup') ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                Sign Up
              </Link>
            </>
          )}
          {token && (
            <button
              onClick={() => {
                localStorage.removeItem('token');
                navigate('/');
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          )}
        </div>
        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col space-y-2 mt-3 bg-indigo-700 px-4 py-2 rounded">
          {token &&
            links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`hover:text-indigo-200 ${
                  isActive(link.path) ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          {!token && (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={`hover:text-indigo-200 ${
                  isActive('/login') ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className={`hover:text-indigo-200 ${
                  isActive('/signup') ? 'text-yellow-300 font-semibold' : ''
                }`}
              >
                Sign Up
              </Link>
            </>
          )}
          {token && (
            <button
              onClick={() => {
                localStorage.removeItem('token');
                setMenuOpen(false);
                navigate('/');
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
