import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Logo className="h-10 w-auto" />
              <span className="font-bold text-2xl text-[#005b9f]">Apna Ghar</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
            <Link to="/listings" className="text-gray-600 hover:text-blue-600 font-medium">Properties</Link>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-blue-600 hover:text-blue-800 font-medium">Admin Panel</Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-gray-600 hover:text-red-600 font-medium"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
              >
                Login / Signup
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium">Home</Link>
            <Link to="/listings" className="block px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium">Properties</Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md font-medium">Dashboard</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="block px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-md font-medium">Admin Panel</Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="block px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-md font-medium">Login / Signup</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
