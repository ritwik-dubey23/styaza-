import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import ScheduleVisitModal from '../components/ScheduleVisitModal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SavedPropertiesPage = ({ setToastMessage }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVisitListing, setSelectedVisitListing] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchSaved = async () => {
      setLoading(true);
      try {
        const res = await api.get('/users/saved');
        if (res.data.success) {
          setSavedListings(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching saved properties:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSaved();
  }, [user, navigate]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 pb-24">
      
      <div className="flex items-center gap-3 border-b border-surface-container-highest/15 pb-4">
        <div className="w-10 h-10 rounded-full bg-secondary-container/40 text-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-[22px]">bookmark</span>
        </div>
        <div>
          <h1 className="font-headline font-black text-2xl text-on-surface">Saved Properties</h1>
          <p className="text-xs text-on-surface-variant">Your bookmarked PGs, hostels, and co-living spaces.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : savedListings.length === 0 ? (
        <div className="bg-surface-container-lowest p-8 rounded-2xl text-center space-y-3 border border-surface-container-highest/15 max-w-md mx-auto">
          <span className="material-symbols-outlined text-4xl text-outline">bookmark_border</span>
          <h3 className="font-headline font-bold text-base text-on-surface">No Saved Properties</h3>
          <p className="text-xs text-on-surface-variant">
            Tap the heart icon on any stay card while browsing to save it to your list!
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold"
          >
            Explore PGs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedListings.map((listing) => (
            <PropertyCard
              key={listing._id}
              listing={listing}
              onScheduleVisit={(l) => setSelectedVisitListing(l)}
            />
          ))}
        </div>
      )}

      {selectedVisitListing && (
        <ScheduleVisitModal
          listing={selectedVisitListing}
          onClose={() => setSelectedVisitListing(null)}
          onSuccess={(msg) => setToastMessage && setToastMessage(msg)}
        />
      )}

    </div>
  );
};

export default SavedPropertiesPage;
