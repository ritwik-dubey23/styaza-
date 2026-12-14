import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const SettingsPage = ({ setToastMessage }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSms, setNotifSms] = useState(true);
  const [notifVisit, setNotifVisit] = useState(true);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setToastMessage && setToastMessage('Account settings updated successfully!');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 pb-24">
      
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-surface-container-highest/15 pb-4">
        <div className="w-10 h-10 rounded-full bg-secondary-container/40 text-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-[22px]">settings</span>
        </div>
        <div>
          <h1 className="font-headline font-black text-2xl text-on-surface">Account Settings & Preferences</h1>
          <p className="text-xs text-on-surface-variant">Customize your theme, notifications, and security settings.</p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        
        {/* Section 1: Appearance & Theme */}
        <section className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container-highest/15 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">palette</span>
              <div>
                <h3 className="font-headline font-bold text-sm text-on-surface">Appearance & Theme</h3>
                <p className="text-xs text-on-surface-variant">Choose between Light and Dark mode appearance.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">
                {theme === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
              <span>{theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}</span>
            </button>
          </div>
        </section>

        {/* Section 2: Notifications */}
        <section className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container-highest/15 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined">notifications</span>
            <h3 className="font-headline font-bold text-sm text-on-surface">Notification Preferences</h3>
          </div>

          <div className="space-y-3 divide-y divide-surface-container-highest/15">
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-xs font-bold text-on-surface">Visit Tour Reminders</p>
                <p className="text-[11px] text-on-surface-variant">Get notified when an owner confirms your visit tour.</p>
              </div>
              <input
                type="checkbox"
                checked={notifVisit}
                onChange={(e) => setNotifVisit(e.target.checked)}
                className="w-5 h-5 accent-secondary cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-3">
              <div>
                <p className="text-xs font-bold text-on-surface">Email Price Alerts</p>
                <p className="text-[11px] text-on-surface-variant">Receive alerts when PGs in your saved area drop prices.</p>
              </div>
              <input
                type="checkbox"
                checked={notifEmail}
                onChange={(e) => setNotifEmail(e.target.checked)}
                className="w-5 h-5 accent-secondary cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-3">
              <div>
                <p className="text-xs font-bold text-on-surface">SMS Verification Updates</p>
                <p className="text-[11px] text-on-surface-variant">Important booking and security codes sent via SMS.</p>
              </div>
              <input
                type="checkbox"
                checked={notifSms}
                onChange={(e) => setNotifSms(e.target.checked)}
                className="w-5 h-5 accent-secondary cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Section 3: Save Changes */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-headline font-bold text-xs shadow-md hover:opacity-95 transition-all"
          >
            Save Settings
          </button>
        </div>

      </form>

    </div>
  );
};

export default SettingsPage;
