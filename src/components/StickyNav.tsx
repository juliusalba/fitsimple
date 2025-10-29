import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BoltIcon } from '@heroicons/react/24/solid';

const StickyNav: React.FC = () => {
  const location = useLocation();
  
  // Show nav on landing page and login page
  const showNav = location.pathname === '/' || location.pathname === '/login';
  
  if (!showNav) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-b from-neutral-900/95 to-slate-900/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <BoltIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-teal-400 transition-colors">
              FitSimple
            </span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/login" 
              className="px-4 py-2 text-sm font-medium text-neutral-300 hover:text-emerald-400 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              to="/login" 
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default StickyNav;