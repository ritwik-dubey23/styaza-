import React, { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const ScheduleVisitModal = ({ listing, onClose, onSuccess }) => {
  const { user } = useAuth();

  const [visitDate, setVisitDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0] // default tomorrow
  );
  const [visitTime, setVisitTime] = useState('04:00 PM');
  const [contactPhone, setContactPhone] = useState(user?.phone || '+91 98765 43210');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const timeSlots = [
    '10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '05:30 PM', '07:00 PM'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Please log in to schedule a visit appointment.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await api.post('/visits', {
        listingId: listing._id,
        visitDate,
        visitTime,
        contactPhone,
        notes
      });

      if (res.data.success) {
        onSuccess && onSuccess('Visit tour appointment scheduled successfully!');
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to schedule visit.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-surface-container-lowest w-full max-w-md rounded-2xl shadow-2xl border border-surface-container-highest/20 overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-4 bg-surface-container-low border-b border-surface-container-highest/15 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">event_available</span>
            <h3 className="font-headline font-bold text-base text-on-surface">Schedule Property Visit</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-error-container/40 border border-error/20 text-error text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Property Summary */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low">
            <img
              alt={listing.title}
              src={listing.images?.[0]?.url || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=300&q=80'}
              className="w-14 h-14 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-headline font-bold text-sm text-on-surface truncate">{listing.title}</h4>
              <p className="text-xs text-on-surface-variant truncate">{listing.location}</p>
              <p className="text-xs font-bold text-secondary">₹{listing.price?.toLocaleString()}/month</p>
            </div>
          </div>

          {/* Visit Date */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Select Visit Date</label>
            <input
              type="date"
              value={visitDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setVisitDate(e.target.value)}
              required
              className="w-full h-11 px-3 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
          </div>

          {/* Time Slots */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Preferred Time Slot</label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setVisitTime(slot)}
                  className={`py-2 px-1 text-center rounded-xl text-xs font-semibold transition-all ${
                    visitTime === slot
                      ? 'bg-secondary text-on-secondary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Contact Phone Number</label>
            <input
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              required
              placeholder="+91 98765 43210"
              className="w-full h-11 px-3 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Special Request / Notes (Optional)</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Interested in double sharing room facing main road..."
              className="w-full p-3 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/40 resize-none"
            />
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-xl bg-primary text-on-primary font-headline font-bold text-sm shadow-md hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            {submitting ? 'Confirming Schedule...' : 'Confirm Visit Tour'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default ScheduleVisitModal;
