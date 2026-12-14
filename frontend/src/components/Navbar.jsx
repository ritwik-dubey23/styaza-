import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import StayzaLogo from './StayzaLogo';

const Navbar = ({ onOpenSearch }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfile(false);
    navigate('/login');
  };

  return (
    <header
      className="fixed top-0 w-full z-50 backdrop-blur-xl pt-safe border-b"
      style={{
        backgroundColor: '#0D1B2A',
        borderBottomColor: 'rgba(255,255,255,0.08)',
        boxShadow: '0 1px 12px rgba(0,0,0,0.4)'
      }}
    >
      <div className="h-16 px-4 max-w-7xl mx-auto flex items-center justify-between gap-2 relative w-full">
        
        {/* Official Stayza Brand Logo — uses the actual provided logo image */}
        <div className="flex items-center min-w-0 flex-shrink-0">
          <Link to="/" className="flex items-center group" aria-label="Stayza Home">
            <StayzaLogo className="h-8 sm:h-9 transition-opacity group-hover:opacity-85" />
          </Link>
        </div>

        {/* Desktop Quick Search Launcher */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full h-10 px-3.5 rounded-full flex items-center justify-between text-sm transition-colors"
            style={{
              backgroundColor: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.6)'
            }}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]" style={{ color: '#0D9488' }}>location_on</span>
              <span>Search college, metro, tech park...</span>
            </span>
            <span
              className="px-2 py-0.5 rounded text-[11px] font-semibold"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.55)' }}
            >
              Koramangala
            </span>
          </button>
        </div>

        {/* Header Right Action Tools */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          
          {/* Mobile Search Button */}
          <button
            aria-label="Search"
            onClick={onOpenSearch}
            className="md:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-colors"
            style={{ color: 'rgba(255,255,255,0.75)' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>

          {/* Theme Toggle (Light / Dark Mode) */}
          <button
            aria-label="Toggle Theme"
            onClick={toggleTheme}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-colors"
            style={{ color: 'rgba(255,255,255,0.75)' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            type="button"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
          </button>

          {/* Notifications Popover Trigger */}
          <div className="relative">
            <button
              aria-label="Notifications"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-colors relative"
              style={{ color: 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              type="button"
              onClick={() => {
                setShowNotif(!showNotif);
                setShowProfile(false);
              }}
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error" style={{ boxShadow: '0 0 0 2px #0D1B2A' }}></span>
            </button>

            {/* Notification Dropdown Panel */}
            {showNotif && (
              <div
                className="absolute right-0 top-12 w-80 rounded-2xl shadow-2xl p-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                style={{
                  backgroundColor: '#0D1B2A',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <div className="flex items-center justify-between pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex items-center gap-1.5">
                    <span className="font-headline font-bold text-sm" style={{ color: '#fff' }}>Notifications</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(13,148,136,0.2)', color: '#0D9488' }}>2 New</span>
                  </div>
                  <span className="text-[11px] font-semibold cursor-pointer hover:underline" style={{ color: '#0D9488' }}>Mark read</span>
                </div>
                <div className="py-2 space-y-2.5 max-h-72 overflow-y-auto">
                  <div
                    className="p-2 rounded-xl flex items-start gap-2.5 cursor-pointer transition-colors"
                    style={{ backgroundColor: 'rgba(13,148,136,0.08)' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(13,148,136,0.08)'}
                  >
                    <span className="material-symbols-outlined text-[18px] mt-0.5" style={{ color: '#0D9488' }}>event_available</span>
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#fff' }}>Visit Confirmed 🎉</p>
                      <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>Stanza Living Boston House tour set for 4:00 PM today.</p>
                      <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>10m ago</span>
                    </div>
                  </div>
                  <div
                    className="p-2 rounded-xl flex items-start gap-2.5 cursor-pointer transition-colors"
                    style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <span className="material-symbols-outlined text-[18px] mt-0.5" style={{ color: '#F59E0B' }}>bolt</span>
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#fff' }}>Price Drop Alert ⚡</p>
                      <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>Zolo CyberHub deposit reduced to ZERO for this week!</p>
                      <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>1h ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Auth Trigger */}
          {user ? (
            <div className="relative">
              <button
                className="relative flex items-center rounded-full focus:outline-none"
                type="button"
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotif(false);
                }}
              >
                <img
                  alt={user.name}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-secondary/30 hover:ring-secondary transition-all"
                  src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[10px] font-bold">check</span>
                </div>
              </button>

              {/* Profile Dropdown Panel */}
              {showProfile && (
                <div
                  className="absolute right-0 top-12 w-64 rounded-2xl shadow-2xl p-3 z-50"
                  style={{
                    backgroundColor: '#0D1B2A',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                >
                  <div className="flex items-center gap-2.5 pb-2.5 mb-1.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <img
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                      src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-headline font-bold text-sm truncate" style={{ color: '#fff' }}>{user.name}</p>
                      <p className="text-[11px] font-medium truncate capitalize" style={{ color: '#0D9488' }}>
                        {user.role === 'owner' ? 'Verified Host' : 'Student / Pro'} • Koramangala
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-0.5">
                    {[
                      { to: '/profile', icon: 'person', label: 'My Profile' },
                      { to: '/saved', icon: 'bookmark', label: `Saved Properties (${user.savedProperties?.length || 0})` },
                      { to: '/my-visits', icon: 'event', label: 'My Visits' },
                    ].map(({ to, icon, label }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setShowProfile(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors"
                        style={{ color: 'rgba(255,255,255,0.65)' }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
                      >
                        <span className="material-symbols-outlined text-[18px]">{icon}</span>
                        <span>{label}</span>
                      </Link>
                    ))}

                    {user.role === 'owner' && (
                      <Link
                        to="/owner"
                        onClick={() => setShowProfile(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors my-1"
                        style={{ backgroundColor: 'rgba(13,148,136,0.15)', color: '#0D9488' }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(13,148,136,0.25)'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(13,148,136,0.15)'}
                      >
                        <span className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
                          <span>Owner Dashboard</span>
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: '#0D9488', color: '#fff' }}>Host</span>
                      </Link>
                    )}

                    <div className="my-1" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}></div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors"
                      style={{ color: '#f87171' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(248,113,113,0.1)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <span className="material-symbols-outlined text-[18px]">logout</span>
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                style={{ color: 'rgba(255,255,255,0.75)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#0D9488', color: '#fff' }}
              >
                Sign Up
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};

export default Navbar;
