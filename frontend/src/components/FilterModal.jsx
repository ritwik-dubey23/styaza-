import React, { useState } from 'react';

const FilterModal = ({ currentFilters, onApply, onClose }) => {
  const [spaceType, setSpaceType] = useState(currentFilters.spaceType || 'All');
  const [budget, setBudget] = useState(currentFilters.budget || 'All');
  const [foodIncluded, setFoodIncluded] = useState(currentFilters.foodIncluded || false);

  const handleApply = () => {
    onApply({
      spaceType,
      budget,
      foodIncluded
    });
    onClose();
  };

  const handleReset = () => {
    setSpaceType('All');
    setBudget('All');
    setFoodIncluded(false);
    onApply({ spaceType: 'All', budget: 'All', foodIncluded: false });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-surface-container-lowest w-full max-w-md rounded-2xl shadow-2xl border border-surface-container-highest/20 overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-4 bg-surface-container-low border-b border-surface-container-highest/15 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">tune</span>
            <h3 className="font-headline font-bold text-base text-on-surface">Filter Stays</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-5">
          
          {/* Space Type */}
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
              Space Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['All', 'Boys PG', 'Girls PG', 'Co-Living', 'Flat'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSpaceType(type)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                    spaceType === type
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
              Budget / Month
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'All', value: 'All' },
                { label: '< ₹10k', value: 'under10k' },
                { label: '₹10k - ₹15k', value: '10k-15k' },
                { label: '₹15k+', value: 'above15k' }
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setBudget(item.value)}
                  className={`py-2 px-2 text-center rounded-xl text-xs font-semibold transition-all ${
                    budget === item.value
                      ? 'bg-secondary text-on-secondary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Food Included Checkbox */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary">restaurant</span>
              <div>
                <p className="text-xs font-bold text-on-surface">3 Times Food Included</p>
                <p className="text-[11px] text-on-surface-variant">Breakfast, Lunch & Dinner included in rent</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={foodIncluded}
              onChange={(e) => setFoodIncluded(e.target.checked)}
              className="w-5 h-5 rounded border-outline-variant text-secondary focus:ring-secondary accent-secondary cursor-pointer"
            />
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-surface-container-low border-t border-surface-container-highest/15 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            Reset All
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="flex-1 h-11 rounded-xl bg-primary text-on-primary font-headline font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
          >
            Apply Filters
          </button>
        </div>

      </div>
    </div>
  );
};

export default FilterModal;
