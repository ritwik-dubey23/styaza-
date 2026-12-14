import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyVisitsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchVisits = async () => {
      setLoading(true);
      try {
        const res = await api.get('/visits/user');
        if (res.data.success) {
          setVisits(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching user visits:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVisits();
  }, [user, navigate]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-24">
      
      <div className="flex items-center gap-3 border-b border-surface-container-highest/15 pb-4">
        <div className="w-10 h-10 rounded-full bg-secondary-container/40 text-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-[22px]">event</span>
        </div>
        <div>
          <h1 className="font-headline font-black text-2xl text-on-surface">Scheduled Property Visits</h1>
          <p className="text-xs text-on-surface-variant">Track physical and virtual room tour appointments.</p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div key={n} className="h-24 rounded-2xl bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : visits.length === 0 ? (
        <div className="bg-surface-container-lowest p-8 rounded-2xl text-center space-y-3 border border-surface-container-highest/15 max-w-md mx-auto">
          <span className="material-symbols-outlined text-4xl text-outline">event_busy</span>
          <h3 className="font-headline font-bold text-base text-on-surface">No Scheduled Visits</h3>
          <p className="text-xs text-on-surface-variant">
            You haven't scheduled any room inspection tours yet. Pick a property and click "Schedule Visit"!
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold"
          >
            Find PGs
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visits.map((visit) => (
            <div key={visit._id} className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-highest/15 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  alt={visit.listing?.title}
                  src={visit.listing?.images?.[0]?.url || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=300&q=80'}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-headline font-bold text-sm text-on-surface">{visit.listing?.title}</h3>
                  <p className="text-xs text-on-surface-variant">{visit.listing?.location}</p>
                  <p className="text-xs font-bold text-secondary mt-0.5">
                    {new Date(visit.visitDate).toLocaleDateString()} at {visit.visitTime}
                  </p>
                </div>
              </div>

              <div className="text-right flex flex-col items-end gap-1">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                  visit.status === 'confirmed' ? 'bg-secondary/20 text-secondary' :
                  visit.status === 'cancelled' ? 'bg-error/20 text-error' : 'bg-tertiary-fixed text-on-tertiary-fixed'
                }`}>
                  {visit.status}
                </span>
                <span className="text-[11px] text-on-surface-variant">Owner Phone: {visit.owner?.phone}</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default MyVisitsPage;
