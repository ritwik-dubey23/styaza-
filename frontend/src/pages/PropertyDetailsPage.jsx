import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ScheduleVisitModal from '../components/ScheduleVisitModal';
import PropertyMap from '../components/PropertyMap';

const PropertyDetailsPage = ({ setToastMessage }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, toggleBookmark } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Review Form state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const fetchListingDetails = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/listings/${id}`);
      if (res.data.success) {
        setListing(res.data.data);
      }
    } catch (err) {
      setError('Property listing not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListingDetails();
  }, [id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setSubmittingReview(true);
    setReviewError('');

    try {
      const res = await api.post(`/listings/${id}/reviews`, {
        rating: newRating,
        comment: newComment
      });

      if (res.data.success) {
        setToastMessage && setToastMessage('Review and rating submitted successfully!');
        setNewComment('');
        fetchListingDetails();
      }
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-on-surface-variant font-semibold mt-3">Loading property details...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center space-y-4">
        <span className="material-symbols-outlined text-4xl text-error">error</span>
        <h2 className="font-headline font-bold text-lg text-on-surface">Property Not Found</h2>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold"
        >
          Back to Discovery
        </button>
      </div>
    );
  }

  const isSaved = user?.savedProperties?.some(
    p => (typeof p === 'string' ? p === listing._id : p._id === listing._id)
  );

  const handleSaveToggle = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const saved = await toggleBookmark(listing._id);
    setToastMessage && setToastMessage(saved ? 'Saved to your favorites!' : 'Removed from saved properties');
  };

  const images = listing.images && listing.images.length > 0
    ? listing.images
    : [{ url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80' }];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28">
      
      {/* 1. PHOTO GALLERY SECTION MATCHING STITCH */}
      <div className="space-y-2">
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-surface-container shadow-sm group">
          <img
            alt={listing.title}
            src={images[selectedPhotoIndex]?.url || images[0].url}
            className="w-full h-full object-cover transition-transform duration-300"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/80 hover:bg-surface-container-lowest text-on-surface shadow-md flex items-center justify-center transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface-container-lowest/80 hover:bg-surface-container-lowest text-on-surface shadow-md flex items-center justify-center transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </>
          )}

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="bg-secondary text-on-secondary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              Physically Verified
            </span>
            {listing.zeroBrokerage && (
              <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                0% Brokerage
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSaveToggle}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm shadow-md flex items-center justify-center active:scale-90 transition-transform"
          >
            <span
              className={`material-symbols-outlined text-[22px] ${isSaved ? 'text-error' : 'text-on-surface-variant'}`}
              style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
            >
              favorite
            </span>
          </button>

          <div className="absolute bottom-3 right-3 bg-primary/75 backdrop-blur-md text-on-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-[15px]">photo_camera</span>
            <span>{selectedPhotoIndex + 1}/{images.length} Photos</span>
          </div>
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhotoIndex(idx)}
                className={`relative aspect-square rounded-xl overflow-hidden bg-surface-container shadow-sm border-2 transition-all ${
                  selectedPhotoIndex === idx ? 'border-secondary scale-[0.98]' : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img alt="Thumbnail" src={img.url} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. TITLE & LOCATION */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-secondary-container text-on-secondary-container px-3 py-0.5 rounded-full font-headline text-xs font-bold">
            {listing.spaceType}
          </span>
          <span className="bg-surface-container-high text-on-surface px-3 py-0.5 rounded-full font-headline text-xs font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-tertiary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            {listing.rating} ({listing.reviewsCount} Reviews)
          </span>
        </div>

        <h1 className="font-headline font-black text-2xl sm:text-3xl text-on-surface leading-tight">
          {listing.title}
        </h1>

        <div className="flex items-start gap-1 text-on-surface-variant text-xs font-medium">
          <span className="material-symbols-outlined text-[18px] text-secondary flex-shrink-0">pin_drop</span>
          <p>{listing.address} <span className="text-secondary font-bold">• {listing.distanceText} ({listing.transitText})</span></p>
        </div>
      </section>

      {/* 3. PRICING & ROOM SHARING */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-4">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider block">Monthly Stay</span>
            <div className="flex items-baseline gap-1">
              <span className="font-price-display font-black text-3xl text-secondary">
                ₹{listing.price?.toLocaleString()}
              </span>
              <span className="text-xs text-on-surface-variant">/ month</span>
            </div>
          </div>

          <div className="bg-surface-container px-3 py-1.5 rounded-xl text-right">
            <span className="text-xs font-bold text-on-surface block">Double Sharing</span>
            <span className="text-[11px] text-secondary font-semibold">
              {listing.foodIncluded ? 'Food Included' : 'Self Kitchen'}
            </span>
          </div>
        </div>

        {listing.sharingOptions && listing.sharingOptions.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-surface-container-highest/15">
            <h3 className="font-headline font-bold text-xs text-on-surface uppercase tracking-wider">Available Room Sharing Options</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {listing.sharingOptions.map((opt, i) => (
                <div key={i} className="p-3 rounded-xl bg-surface-container-low flex flex-col justify-between">
                  <span className="text-xs font-bold text-on-surface">{opt.type}</span>
                  <span className="font-price-display font-extrabold text-sm text-secondary mt-1">
                    ₹{opt.price?.toLocaleString()}/mo
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. MAP COMPONENT WITH GOOGLE MAPS LINK */}
      <PropertyMap
        address={listing.address}
        location={listing.location}
        city={listing.city}
      />

      {/* 5. DAILY FOOD MENU */}
      {listing.foodIncluded && (
        <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-3">
          <div className="flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined">restaurant</span>
            <h2 className="font-headline font-bold text-base text-on-surface">3 Times Daily Food Menu</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-surface-container-low space-y-1">
              <span className="text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-tertiary">wb_twilight</span> Breakfast
              </span>
              <p className="text-xs text-on-surface-variant">{listing.foodMenu?.breakfast || 'Idli Sambhar / Paratha / Tea'}</p>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low space-y-1">
              <span className="text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-tertiary">wb_sunny</span> Lunch
              </span>
              <p className="text-xs text-on-surface-variant">{listing.foodMenu?.lunch || 'North Indian Thali, Dal, Roti, Curd'}</p>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low space-y-1">
              <span className="text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-tertiary">nights_stay</span> Dinner
              </span>
              <p className="text-xs text-on-surface-variant">{listing.foodMenu?.dinner || 'Veg Special Curry, Rice, Milk'}</p>
            </div>
          </div>
        </section>
      )}

      {/* 6. AMENITIES */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-3">
        <h2 className="font-headline font-bold text-base text-on-surface">Verified Property Amenities</h2>
        <div className="flex flex-wrap gap-2">
          {listing.amenities?.map((amenity, index) => (
            <span key={index} className="px-3 py-1.5 rounded-xl bg-surface-container text-xs text-on-surface font-medium flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
              {amenity}
            </span>
          ))}
        </div>
      </section>

      {/* 7. TENANT REVIEWS & RATING FORM */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container-highest/15 space-y-4">
        <div className="flex items-center justify-between border-b border-surface-container-highest/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">rate_review</span>
            <h2 className="font-headline font-bold text-base text-on-surface">Tenant Ratings & Reviews</h2>
          </div>
          <div className="flex items-center gap-1 font-headline font-extrabold text-sm text-on-surface">
            <span className="material-symbols-outlined text-tertiary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span>{listing.rating}</span>
            <span className="text-xs text-on-surface-variant font-normal">({listing.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Add Review Form for Logged-In User */}
        {user ? (
          <form onSubmit={handleAddReview} className="p-4 rounded-xl bg-surface-container-low space-y-3">
            <h3 className="font-headline font-bold text-xs text-on-surface">Write a Tenant Review</h3>
            
            {reviewError && (
              <p className="text-xs text-error font-semibold">{reviewError}</p>
            )}

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-on-surface">Rating:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <span 
                      className={`material-symbols-outlined text-[20px] ${star <= newRating ? 'text-tertiary' : 'text-outline'}`}
                      style={{ fontVariationSettings: star <= newRating ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={2}
              required
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your feedback about room cleanliness, food quality, Wi-Fi speed..."
              className="w-full p-3 bg-surface-container-lowest rounded-xl text-xs text-on-surface border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-secondary/40 resize-none"
            />

            <button
              type="submit"
              disabled={submittingReview}
              className="px-4 py-2 rounded-xl bg-secondary text-on-secondary font-headline text-xs font-bold shadow-sm hover:bg-secondary/90 transition-all"
            >
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        ) : (
          <div className="p-3.5 rounded-xl bg-surface-container-low text-center space-y-1">
            <p className="text-xs text-on-surface-variant font-medium">Want to share your experience with this property?</p>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-xs font-bold text-secondary hover:underline"
            >
              Log in to leave a tenant review
            </button>
          </div>
        )}

        {/* Existing Reviews List */}
        <div className="space-y-3 pt-2">
          {listing.reviewsList && listing.reviewsList.length > 0 ? (
            listing.reviewsList.map((rev) => (
              <div key={rev._id} className="p-3.5 rounded-xl bg-surface-container-low space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      alt={rev.user?.name || 'Tenant'}
                      src={rev.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <span className="font-headline font-bold text-xs text-on-surface">{rev.user?.name || 'Verified Tenant'}</span>
                  </div>
                  <div className="flex items-center text-tertiary">
                    {[...Array(rev.rating)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant">{rev.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-on-surface-variant text-center py-2">No reviews written yet. Be the first tenant to leave a review!</p>
          )}
        </div>
      </section>

      {/* 8. OWNER CONTACT HIGHLIGHT */}
      <section className="bg-surface-container-low rounded-2xl p-5 flex items-center justify-between gap-4 border border-surface-container-highest/20">
        <div className="flex items-center gap-3">
          <img
            alt={listing.owner?.name || 'Owner'}
            src={listing.owner?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-secondary/40"
          />
          <div>
            <h3 className="font-headline font-bold text-sm text-on-surface">Listed by {listing.owner?.name || 'Rajesh Kumar'}</h3>
            <p className="text-xs text-secondary font-medium">Verified Property Owner • Responds in 10 mins</p>
          </div>
        </div>
      </section>

      {/* 9. FIXED BOTTOM ACTION DRAWER MATCHING STITCH */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-container-highest/20 p-3 pb-safe shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-on-surface-variant font-bold uppercase block">Starting Rent</span>
            <span className="font-price-display font-black text-xl text-on-surface">₹{listing.price?.toLocaleString()}</span>
            <span className="text-xs text-on-surface-variant">/mo</span>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-xs justify-end">
            <button
              type="button"
              onClick={() => setShowScheduleModal(true)}
              className="flex-1 h-11 px-3 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-headline text-xs font-bold transition-all flex items-center justify-center gap-1"
            >
              Schedule Visit
            </button>
            
            <a
              href={`tel:${listing.owner?.phone || '+919845012345'}`}
              className="flex-1 h-11 px-4 rounded-xl bg-secondary text-on-secondary font-headline text-xs font-bold shadow-md hover:bg-secondary/90 transition-all flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">call</span>
              <span>Call Owner</span>
            </a>
          </div>
        </div>
      </div>

      {showScheduleModal && (
        <ScheduleVisitModal
          listing={listing}
          onClose={() => setShowScheduleModal(false)}
          onSuccess={(msg) => setToastMessage && setToastMessage(msg)}
        />
      )}

    </div>
  );
};

export default PropertyDetailsPage;
