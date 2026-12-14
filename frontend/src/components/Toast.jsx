import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-20 right-4 z-50 animate-in slide-in-from-bottom duration-300">
      <div className={`px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border text-xs font-semibold ${
        type === 'success'
          ? 'bg-secondary text-on-secondary border-secondary-container'
          : 'bg-error text-on-error border-error-container'
      }`}>
        <span className="material-symbols-outlined text-[18px]">
          {type === 'success' ? 'check_circle' : 'error'}
        </span>
        <span>{message}</span>
        <button type="button" onClick={onClose} className="ml-2 opacity-80 hover:opacity-100">
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
};

export default Toast;
