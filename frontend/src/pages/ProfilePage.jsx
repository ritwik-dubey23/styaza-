import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6 pb-24">
      <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-surface-container-highest/15 text-center space-y-4">
        <img
          alt={user.name}
          src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
          className="w-24 h-24 rounded-full object-cover mx-auto ring-4 ring-secondary/30"
        />
        <div>
          <h1 className="font-headline font-black text-2xl text-on-surface">{user.name}</h1>
          <p className="text-xs text-secondary font-bold uppercase tracking-wider mt-1">{user.role} Account</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-4 border-t border-surface-container-highest/15">
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase block">Email</span>
            <span className="text-xs font-bold text-on-surface">{user.email}</span>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase block">Phone</span>
            <span className="text-xs font-bold text-on-surface">{user.phone || '+91 98765 43210'}</span>
          </div>
        </div>

        {user.role === 'owner' && (
          <Link
            to="/owner"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary text-on-secondary font-headline font-bold text-xs shadow-md hover:bg-secondary/90 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
            Go to Owner Host Dashboard
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
