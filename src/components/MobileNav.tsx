import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  FireIcon, 
  ScaleIcon, 
  ChartBarIcon, 
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const MobileNav: React.FC = () => {
  const location = useLocation();
  
  // Don't show mobile nav on login or onboarding pages
  if (location.pathname === '/login' || location.pathname.startsWith('/onboarding')) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-neutral-900 border-t border-white/10 z-40 sm:hidden">
      <div className="flex justify-around py-2">
        <Link 
          to="/dashboard" 
          className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
            location.pathname === '/dashboard' 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <HomeIcon className="w-6 h-6 mb-1" />
          <span className="text-xs">Home</span>
        </Link>
        
        <Link 
          to="/workout" 
          className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
            location.pathname === '/workout' 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <FireIcon className="w-6 h-6 mb-1" />
          <span className="text-xs">Workout</span>
        </Link>
        
        <Link 
          to="/nutrition" 
          className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
            location.pathname === '/nutrition' 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <ScaleIcon className="w-6 h-6 mb-1" />
          <span className="text-xs">Nutrition</span>
        </Link>
        
        <Link 
          to="/progress" 
          className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
            location.pathname === '/progress' 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <ChartBarIcon className="w-6 h-6 mb-1" />
          <span className="text-xs">Progress</span>
        </Link>
        
        <Link 
          to="/community" 
          className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
            location.pathname === '/community' 
              ? 'text-emerald-400 bg-emerald-500/10' 
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <UserGroupIcon className="w-6 h-6 mb-1" />
          <span className="text-xs">Community</span>
        </Link>
      </div>
    </div>
  );
};

export default MobileNav;