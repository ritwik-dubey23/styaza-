import React from 'react';

const PropertyMap = ({ address, location, city, lat = 12.9352, lng = 77.6245 }) => {
  const fullLocationQuery = encodeURIComponent(`${address || ''} ${location || ''} ${city || ''}`);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${fullLocationQuery}`;

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-3">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-secondary">
          <span className="material-symbols-outlined">map</span>
          <h3 className="font-headline font-bold text-base text-on-surface">Property Location & Transit Map</h3>
        </div>

        {/* Open in Google Maps Button */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-1.5 rounded-xl bg-secondary-container text-on-secondary-container text-xs font-bold hover:bg-secondary-container/80 transition-all flex items-center gap-1.5 shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          <span>Open in Google Maps</span>
        </a>
      </div>

      {/* Map Graphic Container */}
      <div 
        className="w-full h-52 rounded-xl bg-cover bg-center relative flex flex-col justify-between p-4 shadow-inner overflow-hidden border border-surface-container-highest/20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80')`
        }}
      >
        {/* Safe Location Pin Badge */}
        <div className="self-start px-3 py-1.5 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md text-on-surface text-xs font-bold flex items-center gap-2 shadow-md">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping"></span>
          <span>Verified Safe Location Area</span>
        </div>

        {/* Address Card Overlay */}
        <div className="px-4 py-2.5 rounded-xl bg-primary/90 backdrop-blur-md text-on-primary text-xs flex items-center justify-between gap-3 shadow-lg">
          <div className="min-w-0">
            <p className="font-headline font-bold text-white truncate">{location}, {city}</p>
            <p className="text-[11px] text-slate-300 truncate">{address}</p>
          </div>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-lg bg-secondary text-on-secondary text-[11px] font-bold shrink-0 hover:bg-secondary/90"
          >
            Navigate
          </a>
        </div>
      </div>

    </div>
  );
};

export default PropertyMap;
