import React from 'react';

/**
 * StayzaLogo — renders the official Stayza brand logo.
 *
 * Props:
 *  className  – outer wrapper class (controls height via Tailwind h-* utility)
 *  iconOnly   – if true, renders only the square house-pin icon (favicon.png)
 *               useful for very tight spaces or square avatar contexts
 */
const StayzaLogo = ({ className = 'h-8 sm:h-9', iconOnly = false }) => {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src={iconOnly ? '/favicon.png' : '/stayza_logo.png'}
        alt="Stayza"
        className="h-full w-auto object-contain"
        draggable={false}
        onError={(e) => {
          // Silent fallback — hide broken img rather than show broken icon
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
};

export default StayzaLogo;
