import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import ScheduleVisitModal from '../components/ScheduleVisitModal';
import FilterModal from '../components/FilterModal';
import { detectCurrentLocation } from '../services/locationService';

const HomePage = ({ toastMessage, setToastMessage }) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpaceType, setActiveSpaceType] = useState('All');
  const [activeHotspot, setActiveHotspot] = useState('All');
  const [detectingLoc, setDetectingLoc] = useState(false);
  
  const [selectedListingForVisit, setSelectedListingForVisit] = useState(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filters, setFilters] = useState({ spaceType: 'All', budget: 'All', foodIncluded: false });

  const fetchListings = async () => {
    setLoading(true);
    try {
      let url = `/listings?`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;
      if (activeSpaceType !== 'All') url += `spaceType=${encodeURIComponent(activeSpaceType)}&`;
      if (activeHotspot !== 'All') url += `city=${encodeURIComponent(activeHotspot)}&`;

      if (filters.budget === 'under10k') url += `maxPrice=10000&`;
      if (filters.budget === '10k-15k') url += `minPrice=10000&maxPrice=15000&`;
      if (filters.budget === 'above15k') url += `minPrice=15000&`;
      if (filters.foodIncluded) url += `foodIncluded=true&`;

      const res = await api.get(url);
      if (res.data.success) {
        setListings(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching listings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [searchQuery, activeSpaceType, activeHotspot, filters]);

  const handleDetectLocation = async () => {
    setDetectingLoc(true);
    try {
      const loc = await detectCurrentLocation();
      setSearchQuery(loc.city);
      setToastMessage && setToastMessage(`Location detected: ${loc.city}`);
    } catch (err) {
      console.error(err);
    } finally {
      setDetectingLoc(false);
    }
  };

  const hotspots = [
    { name: 'Koramangala', count: 142 },
    { name: 'HSR Layout', count: 98 },
    { name: 'Indiranagar', count: 76 },
    { name: 'Whitefield', count: 115 },
    { name: 'Electronic City', count: 84 }
  ];

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* 1. HERO SECTION WITH PREMIUM ROOM INTERIOR BACKGROUND */}
      <section className="relative min-h-[440px] md:min-h-[500px] flex items-center justify-center px-4 py-10 bg-slate-900 overflow-hidden">
        
        {/* Interior background image with smooth dark overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1920&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/60" />

        {/* Hero Content */}
        <div className="relative max-w-4xl mx-auto w-full space-y-5 text-center text-white z-10 pt-4">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/30 backdrop-blur-md border border-secondary-container/30 text-secondary-container">
            <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
            <span className="font-caption text-xs font-bold tracking-wide uppercase">
              10,000+ Verified PGs in BLR, DEL, PUN & HYD
            </span>
          </div>

          <h1 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-white leading-tight">
            Find a place that <span className="text-secondary underline decoration-secondary-container decoration-4 underline-offset-4">feels like home.</span>
            <span className="block text-xl sm:text-2xl text-secondary font-bold mt-2 tracking-normal">
              Find. Connect. Stay.
            </span>
          </h1>

          <p className="font-body text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-medium">
            Discover verified rooms, flats, PGs, or hostels and connect directly with the owner. Zero Brokerage • Direct Owner Connect.
          </p>

          {/* Hero Search Box matching Stitch */}
          <div className="relative max-w-2xl mx-auto bg-surface-container-lowest/95 backdrop-blur-xl rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10 text-left space-y-3.5">
            
            {/* Search Input */}
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-secondary text-[20px] pointer-events-none">
                location_on
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter college, metro station, city (e.g. Indore)..."
                className="w-full h-12 pl-10 pr-24 bg-surface-container-low rounded-xl font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary/40 transition-all"
              />
              <div className="absolute right-2 flex items-center gap-1">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1 text-outline hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={detectingLoc}
                  className="px-2.5 py-1 rounded-lg bg-secondary/15 text-secondary hover:bg-secondary/30 font-bold text-xs flex items-center gap-1 transition-all"
                  title="Detect current location"
                >
                  <span className="material-symbols-outlined text-[15px]">my_location</span>
                  <span className="hidden sm:inline">{detectingLoc ? 'Detecting...' : 'Detect'}</span>
                </button>
              </div>
            </div>

            {/* Space Type Chips */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                <span>SPACE TYPE</span>
                <button 
                  type="button" 
                  onClick={() => { setActiveSpaceType('All'); setShowFilterModal(true); }}
                  className="text-secondary hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">tune</span> Filter
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {['All', 'Boys PG', 'Girls PG', 'Co-Living', 'Flat'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveSpaceType(type)}
                    className={`px-3.5 py-1.5 rounded-full font-headline text-xs font-bold whitespace-nowrap transition-all ${
                      activeSpaceType === type
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. QUICK CATEGORY BUBBLES */}
      <section className="max-w-7xl mx-auto px-4 w-full mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          
          <button
            type="button"
            onClick={() => setActiveSpaceType('Boys PG')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:bg-surface-container-low transition-all border border-surface-container-highest/15 group"
          >
            <div className="w-12 h-12 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">school</span>
            </div>
            <span className="font-headline font-bold text-xs text-on-surface">Student Hostels</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSpaceType('Co-Living')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:bg-surface-container-low transition-all border border-surface-container-highest/15 group"
          >
            <div className="w-12 h-12 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">apartment</span>
            </div>
            <span className="font-headline font-bold text-xs text-on-surface">Luxury Co-Living</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSpaceType('Girls PG')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:bg-surface-container-low transition-all border border-surface-container-highest/15 group"
          >
            <div className="w-12 h-12 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">bed</span>
            </div>
            <span className="font-headline font-bold text-xs text-on-surface">Single Rooms</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSpaceType('Flat')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:bg-surface-container-low transition-all border border-surface-container-highest/15 group"
          >
            <div className="w-12 h-12 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">home_work</span>
            </div>
            <span className="font-headline font-bold text-xs text-on-surface">Flats & Shares</span>
          </button>

        </div>
      </section>

      {/* 3. POPULAR HOTSPOTS SELECTOR */}
      <section className="max-w-7xl mx-auto px-4 w-full mt-8 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-secondary">near_me</span>
            <h2 className="font-headline font-bold text-lg text-on-surface">Trending Hotspots</h2>
          </div>
          <button 
            type="button" 
            onClick={() => setActiveHotspot('All')}
            className="text-xs font-bold text-secondary flex items-center hover:underline"
          >
            View All Cities
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setActiveHotspot('All')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeHotspot === 'All'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container'
            }`}
          >
            All Locations
          </button>

          {hotspots.map((h) => (
            <button
              key={h.name}
              type="button"
              onClick={() => setActiveHotspot(h.name)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                activeHotspot === h.name
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container'
              }`}
            >
              <span>{h.name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeHotspot === h.name ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface-variant'
              }`}>
                {h.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. FEATURED VERIFIED LISTINGS FEED */}
      <section className="max-w-7xl mx-auto px-4 w-full mt-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-headline font-bold text-xl text-on-surface">Verified Student & Pro Stays</h2>
            <p className="text-xs text-on-surface-variant">Inspected personally • Verified Food • Fast WiFi</p>
          </div>
          <span className="px-2.5 py-1 rounded bg-tertiary-fixed text-on-tertiary-fixed font-caption text-xs font-bold uppercase tracking-wider">
            Fast Fill
          </span>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-surface-container animate-pulse" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          /* Empty State */
          <div className="bg-surface-container-lowest p-8 rounded-2xl text-center space-y-3 border border-surface-container-highest/15">
            <span className="material-symbols-outlined text-4xl text-outline">search_off</span>
            <h3 className="font-headline font-bold text-base text-on-surface">No PGs or Hostels Found</h3>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto">
              We couldn't find any stays matching your filters. Try clearing your search or location filter!
            </p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setActiveSpaceType('All'); setActiveHotspot('All'); }}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Listing Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <PropertyCard
                key={listing._id}
                listing={listing}
                onScheduleVisit={(l) => setSelectedListingForVisit(l)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Schedule Visit Modal */}
      {selectedListingForVisit && (
        <ScheduleVisitModal
          listing={selectedListingForVisit}
          onClose={() => setSelectedListingForVisit(null)}
          onSuccess={(msg) => setToastMessage(msg)}
        />
      )}

      {/* Filter Modal */}
      {showFilterModal && (
        <FilterModal
          currentFilters={filters}
          onClose={() => setShowFilterModal(false)}
          onApply={(newFilters) => setFilters(newFilters)}
        />
      )}

    </div>
  );
};

export default HomePage;
