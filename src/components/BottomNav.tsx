import { Link, useLocation } from 'react-router-dom';
import { Home, Dumbbell, UtensilsCrossed, TrendingUp, Users } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();

  const tabs = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Workout', path: '/workout', icon: Dumbbell },
    { name: 'Nutrition', path: '/nutrition', icon: UtensilsCrossed },
    { name: 'Progress', path: '/progress', icon: TrendingUp },
    { name: 'Community', path: '/community', icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 shadow-lg z-50">
      <div className="flex justify-around items-center h-[72px] max-w-screen-lg mx-auto px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex flex-col items-center justify-center min-w-[48px] h-[56px] transition-colors ${
                isActive ? 'text-primary-600' : 'text-neutral-500'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-caption ${isActive ? 'font-medium' : 'font-normal'}`}>
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
