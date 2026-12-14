import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MobileNav = () => {
  const { user } = useAuth();

  const navItems = [
    { label: 'Explore', path: '/', icon: 'search' },
    { label: 'Saved', path: '/saved', icon: 'bookmark' },
    { label: 'Visits', path: '/my-visits', icon: 'event' },
    { label: user ? 'Profile' : 'Login', path: user ? '/profile' : '/login', icon: 'person' }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-surface-container-highest/20 pb-safe">
      <div className="h-14 flex items-center justify-around px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                isActive
                  ? 'text-secondary font-bold'
                  : 'text-on-surface-variant hover:text-on-surface font-medium'
              }`
            }
          >
            <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
            <span className="text-[11px] leading-tight">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;
