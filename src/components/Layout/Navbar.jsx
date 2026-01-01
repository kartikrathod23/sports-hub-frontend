import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children, onClick }) => (
    <Link
      to={to}
      onClick={onClick}
      className={`block px-4 py-2 rounded-lg transition-colors ${
        isActive(to)
          ? 'bg-emerald-700 text-white'
          : 'text-emerald-100 hover:bg-emerald-700/50'
      }`}
    >
      {children}
    </Link>
  );

  return (
    <nav className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center space-x-2 hover:scale-105 transition-transform">
            <span className="text-3xl">🎯</span>
            <span className="hidden sm:inline">Sports Hub</span>
            <span className="sm:hidden">Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <NavLink to="/">All Games</NavLink>
            <NavLink to="/favorites">Favorites</NavLink>
            
            <div className="flex items-center space-x-3 border-l border-emerald-400 pl-6 ml-4">
              <div className="text-md">
                <span className="text-emerald-100">Welcome,</span>
                <span className="font-semibold ml-1">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-emerald-700 hover:bg-emerald-800 px-4 py-2 rounded-lg transition text-sm font-medium shadow-md hover:shadow-lg cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-emerald-700/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-emerald-400 py-4 space-y-2">
            <NavLink to="/" onClick={() => setIsOpen(false)}>
              All Games
            </NavLink>
            <NavLink to="/favorites" onClick={() => setIsOpen(false)}>
              Favorites
            </NavLink>
            
            <div className="px-4 py-3 border-t border-emerald-400 mt-2 pt-4">
              <div className="text-sm mb-3">
                <span className="text-emerald-100">Logged in as</span>
                <div className="font-semibold text-lg">{user?.name}</div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-emerald-700 hover:bg-emerald-800 px-4 py-3 rounded-lg transition font-medium shadow-md"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;