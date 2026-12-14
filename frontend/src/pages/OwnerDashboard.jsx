import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const OwnerDashboard = ({ setToastMessage }) => {
  const { user } = useAuth();
  
  const [listings, setListings] = useState([]);
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Listing Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    spaceType: 'Co-Living',
    price: '',
    deposit: '',
    location: 'Koramangala',
    city: 'Bengaluru',
    address: '',
    imageUrl: '',
    amenities: 'High Speed WiFi, 3 Meals, Central AC, Daily Housekeeping'
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [listingsRes, visitsRes] = await Promise.all([
        api.get('/listings'),
        api.get('/visits/owner')
      ]);

      if (listingsRes.data.success) {
        // Filter listings owned by current user
        setListings(listingsRes.data.data.filter(l => l.owner?._id === user?._id || l.owner === user?._id));
      }
      if (visitsRes.data.success) {
        setVisits(visitsRes.data.data);
      }
    } catch (err) {
      console.error('Error fetching owner data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleCreateListing = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/listings', formData);
      if (res.data.success) {
        setToastMessage && setToastMessage('New property listing posted successfully!');
        setShowAddModal(false);
        setFormData({
          title: '',
          description: '',
          spaceType: 'Co-Living',
          price: '',
          deposit: '',
          location: 'Koramangala',
          city: 'Bengaluru',
          address: '',
          imageUrl: '',
          amenities: 'High Speed WiFi, 3 Meals, Central AC, Daily Housekeeping'
        });
        fetchData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateVisitStatus = async (visitId, status) => {
    try {
      const res = await api.patch(`/visits/${visitId}/status`, { status });
      if (res.data.success) {
        setToastMessage && setToastMessage(`Visit request status updated to ${status}!`);
        fetchData();
      }
    } catch (err) {
      console.error('Failed to update visit status:', err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 pb-24">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline font-black text-2xl text-on-surface">Host & Owner Dashboard</h1>
          <p className="text-xs text-on-surface-variant">Manage your posted properties and prospective tenant visit schedules.</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-secondary text-on-secondary font-headline font-bold text-xs shadow-md hover:bg-secondary/90 transition-all flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>Post New Property</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-highest/15 shadow-sm space-y-1">
          <span className="text-xs font-bold text-on-surface-variant uppercase">Posted Properties</span>
          <p className="font-price-display font-black text-2xl text-on-surface">{listings.length}</p>
        </div>
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-highest/15 shadow-sm space-y-1">
          <span className="text-xs font-bold text-on-surface-variant uppercase">Total Visit Requests</span>
          <p className="font-price-display font-black text-2xl text-secondary">{visits.length}</p>
        </div>
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-highest/15 shadow-sm space-y-1">
          <span className="text-xs font-bold text-on-surface-variant uppercase">Pending Approvals</span>
          <p className="font-price-display font-black text-2xl text-tertiary">
            {visits.filter(v => v.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Section 1: Incoming Visit Requests */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-4">
        <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">event_available</span>
          Tenant Visit Tour Requests ({visits.length})
        </h2>

        {visits.length === 0 ? (
          <p className="text-xs text-on-surface-variant py-4 text-center">No incoming visit appointments yet.</p>
        ) : (
          <div className="space-y-3">
            {visits.map((visit) => (
              <div key={visit._id} className="p-4 rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-bold text-sm text-on-surface">{visit.user?.name || 'Prospective Tenant'}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      visit.status === 'confirmed' ? 'bg-secondary/20 text-secondary' :
                      visit.status === 'cancelled' ? 'bg-error/20 text-error' : 'bg-tertiary-fixed text-on-tertiary-fixed'
                    }`}>
                      {visit.status}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    Property: <strong className="text-on-surface">{visit.listing?.title}</strong>
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Date & Time: <strong>{new Date(visit.visitDate).toLocaleDateString()} at {visit.visitTime}</strong>
                  </p>
                  <p className="text-xs text-on-surface-variant">Phone: <strong>{visit.contactPhone}</strong></p>
                </div>

                {visit.status === 'pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateVisitStatus(visit._id, 'confirmed')}
                      className="px-3.5 py-1.5 rounded-lg bg-secondary text-on-secondary text-xs font-bold shadow-sm"
                    >
                      Approve Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateVisitStatus(visit._id, 'cancelled')}
                      className="px-3 py-1.5 rounded-lg bg-surface-container text-error text-xs font-semibold"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Manage Posted Listings */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-4">
        <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">domain</span>
          My Listed Properties ({listings.length})
        </h2>

        {listings.length === 0 ? (
          <div className="text-center py-6 space-y-2">
            <p className="text-xs text-on-surface-variant">You haven't posted any property listings yet.</p>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold"
            >
              Post First Listing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {listings.map((item) => (
              <div key={item._id} className="p-3.5 rounded-xl bg-surface-container-low flex items-center gap-3">
                <img
                  alt={item.title}
                  src={item.images?.[0]?.url || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=300&q=80'}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-headline font-bold text-sm text-on-surface truncate">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant truncate">{item.location}</p>
                  <p className="text-xs font-bold text-secondary">₹{item.price?.toLocaleString()}/mo</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Add New Listing Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-2xl shadow-2xl border border-surface-container-highest/20 overflow-hidden">
            <div className="px-5 py-4 bg-surface-container-low border-b border-surface-container-highest/15 flex items-center justify-between">
              <h3 className="font-headline font-bold text-base text-on-surface">Post New Property Listing</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="p-5 space-y-3.5 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">Property Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aura Premium Boys PG"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">Space Type</label>
                  <select
                    value={formData.spaceType}
                    onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                  >
                    <option value="Boys PG">Boys PG</option>
                    <option value="Girls PG">Girls PG</option>
                    <option value="Co-Living">Co-Living</option>
                    <option value="Flat">1/2 BHK Flat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">Monthly Rent (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="11500"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">Locality/Area</label>
                  <input
                    type="text"
                    required
                    placeholder="Koramangala 4th Block"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">City</label>
                  <input
                    type="text"
                    required
                    placeholder="Bengaluru"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">Full Address</label>
                <input
                  type="text"
                  required
                  placeholder="12th Main Road, 4th Block, Koramangala"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">Photo Image URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Spacious room with study desks, fiber internet, 3 meals..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 bg-surface-container-low rounded-xl text-xs text-on-surface border border-outline-variant/30 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-secondary text-on-secondary font-headline font-bold text-xs shadow-md hover:bg-secondary/90 transition-all"
              >
                {submitting ? 'Publishing...' : 'Publish Listing'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default OwnerDashboard;
