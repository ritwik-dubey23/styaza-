import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PropertyCard = ({ listing, onScheduleVisit }) => {
  const { user, toggleBookmark } = useAuth();
  const navigate = useNavigate();

  const isSaved = user?.savedProperties?.some(
    p => (typeof p === 'string' ? p === listing._id : p._id === listing._id)
  );

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    await toggleBookmark(listing._id);
  };

  const primaryImage = listing.images && listing.images.length > 0
    ? listing.images[0].url
    : 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80';

  return (
    <article className="bg-surface-container-lowest rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col group border border-surface-container-highest/15 transition-all duration-300">
      
      {/* Property Image Container */}
      <div className="relative w-full aspect-[16/10] bg-surface-container overflow-hidden">
        <Link to={`/property/${listing._id}`}>
          <img
            alt={listing.title}
            src={primaryImage}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        {/* Top Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1 pr-12 pointer-events-none">
          <span className="px-2.5 py-0.5 rounded-md bg-secondary text-on-secondary font-caption text-xs font-semibold flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-[13px]">verified</span>
            {listing.spaceType || 'Co-Living'}
          </span>
          {listing.zeroBrokerage && (
            <span className="px-2.5 py-0.5 rounded-md bg-tertiary-fixed text-on-tertiary-fixed font-caption text-xs font-bold shadow-sm">
              Zero Brokerage
            </span>
          )}
        </div>

        {/* Favorite Bookmark Button */}
        <button
          aria-label="Save listing"
          onClick={handleFavoriteClick}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface flex items-center justify-center shadow-md active:scale-90 transition-transform"
          type="button"
        >
          <span
            className={`material-symbols-outlined text-[18px] ${
              isSaved ? 'text-error' : 'text-on-surface-variant hover:text-error'
            }`}
            style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
        </button>

        {/* Bottom Rating Badge */}
        <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-primary/80 backdrop-blur-md text-on-primary flex items-center gap-1 text-xs font-bold shadow-sm">
          <span className="material-symbols-outlined text-[13px] text-tertiary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span>{listing.rating || '4.8'}</span>
          <span className="text-on-primary-container font-normal text-[10px]">({listing.reviewsCount || 42})</span>
        </div>
      </div>

      {/* Property Details Content */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          
          {/* Header & Title */}
          <div className="flex justify-between items-start gap-2">
            <div className="flex-1 min-w-0">
              <Link to={`/property/${listing._id}`}>
                <h3 className="font-headline font-bold text-base text-on-surface hover:text-secondary transition-colors line-clamp-1">
                  {listing.title}
                </h3>
              </Link>
              <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5 truncate">
                <span className="material-symbols-outlined text-[15px] text-secondary flex-shrink-0">location_on</span>
                <span>{listing.location}, {listing.city} • {listing.distanceText || '2.4 km away'}</span>
              </p>
            </div>

            {/* Price Display in Tabular Numbers */}
            <div className="text-right flex-shrink-0 pl-1">
              <div className="font-price-display font-extrabold text-lg text-on-surface leading-none">
                ₹{listing.price?.toLocaleString() || '11,500'}
              </div>
              <span className="text-[11px] text-on-surface-variant">/month</span>
            </div>
          </div>

          {/* Amenities Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {listing.foodIncluded && (
              <span className="px-2 py-0.5 rounded bg-surface-container text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
                <span className="material-symbols-outlined text-[13px] text-secondary">restaurant</span>
                3 Meals Included
              </span>
            )}
            <span className="px-2 py-0.5 rounded bg-surface-container text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[13px] text-secondary">wifi</span>
              WiFi
            </span>
            <span className="px-2 py-0.5 rounded bg-surface-container text-[11px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[13px] text-secondary">ac_unit</span>
              AC
            </span>
          </div>

        </div>

        {/* Footer Quick Action Drawer */}
        <div className="pt-3 border-t border-surface-container-highest/15 flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 animate-pulse"></span>
            <span className="text-[11px] text-on-surface font-medium truncate">
              Owner responds in 10 mins
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => onScheduleVisit && onScheduleVisit(listing)}
              className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high text-xs font-semibold transition-colors"
            >
              Schedule Visit
            </button>
            <Link
              to={`/property/${listing._id}`}
              className="px-3.5 py-1.5 rounded-lg bg-secondary text-on-secondary text-xs font-bold shadow-sm hover:bg-secondary/90 transition-all flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">call</span>
              <span>Contact</span>
            </Link>
          </div>
        </div>

      </div>

    </article>
  );
};

export default PropertyCard;
