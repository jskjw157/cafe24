import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FilterOptions {
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'popular';
  categories: string[];
  priceRange: [number, number];
  colors: string[];
  inStockOnly: boolean;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
  resultCount: number;
}

const CATEGORY_OPTIONS = [
  'All Jewelry',
  'Bracelets',
  'Necklaces',
  'Rings',
  'Earrings'
];

const COLOR_OPTIONS = [
  { name: 'Silver', value: 'silver', hex: '#C0C0C0' },
  { name: 'Gold', value: 'gold', hex: '#FFD700' },
  { name: 'Black', value: 'black', hex: '#000000' }
];

const SORT_OPTIONS: Array<{
  value: FilterOptions['sortBy'];
  label: string;
}> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'popular', label: 'Most Popular' }
];

const PRICE_MIN = 0;
const PRICE_MAX = 150000;

const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onApply,
  currentFilters,
  resultCount
}) => {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(currentFilters);

  // Sync with external filters when modal opens
  useEffect(() => {
    if (isOpen) {
      setLocalFilters(currentFilters);
    }
  }, [isOpen, currentFilters]);

  const handleClearAll = () => {
    setLocalFilters({
      sortBy: 'newest',
      categories: [],
      priceRange: [PRICE_MIN, PRICE_MAX],
      colors: [],
      inStockOnly: false
    });
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleCategoryToggle = (category: string) => {
    setLocalFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleColorToggle = (color: string) => {
    setLocalFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const handlePriceRangeChange = (index: 0 | 1, value: string) => {
    const numValue = parseInt(value) || 0;
    const clampedValue = Math.max(PRICE_MIN, Math.min(PRICE_MAX, numValue));

    setLocalFilters(prev => {
      const newRange: [number, number] = [prev.priceRange[0], prev.priceRange[1]];
      newRange[index] = clampedValue;

      // Ensure min <= max
      if (index === 0 && newRange[0] > newRange[1]) {
        newRange[1] = newRange[0];
      } else if (index === 1 && newRange[1] < newRange[0]) {
        newRange[0] = newRange[1];
      }

      return { ...prev, priceRange: newRange };
    });
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  const modalVariants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    exit: {
      x: '100%',
      transition: { duration: 0.3 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Modal Sidebar */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-white z-50 overflow-y-auto shadow-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-black z-10">
                <div className="flex justify-between items-center px-6 py-5">
                  <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase">Filter & Sort</h2>
                  <button
                    onClick={onClose}
                    className="text-[11px] font-bold tracking-[0.15em] uppercase hover:opacity-50 transition-opacity"
                  >
                    CLOSE
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow px-6 py-8 space-y-10">
                {/* Sort By Section */}
                <section>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-5">
                    SORT BY
                  </h3>
                  <div className="space-y-3">
                    {SORT_OPTIONS.map(option => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className="relative w-4 h-4 border border-black flex items-center justify-center">
                          {localFilters.sortBy === option.value && (
                            <div className="w-2 h-2 bg-black rounded-full" />
                          )}
                        </div>
                        <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
                          {option.label}
                        </span>
                        <input
                          type="radio"
                          name="sortBy"
                          value={option.value}
                          checked={localFilters.sortBy === option.value}
                          onChange={() => setLocalFilters(prev => ({ ...prev, sortBy: option.value }))}
                          className="sr-only"
                        />
                      </label>
                    ))}
                  </div>
                </section>

                {/* Category Filter */}
                <section>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-5">
                    CATEGORY
                  </h3>
                  <div className="space-y-3">
                    {CATEGORY_OPTIONS.map(category => {
                      const isChecked = localFilters.categories.includes(category);
                      return (
                        <label
                          key={category}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="w-4 h-4 border border-black flex items-center justify-center">
                            {isChecked && (
                              <div className="w-2.5 h-2.5 bg-black" />
                            )}
                          </div>
                          <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
                            {category}
                          </span>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleCategoryToggle(category)}
                            className="sr-only"
                          />
                        </label>
                      );
                    })}
                  </div>
                </section>

                {/* Price Range */}
                <section>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-5">
                    PRICE RANGE
                  </h3>
                  <div className="space-y-5">
                    {/* Range Display */}
                    <div className="flex items-center justify-between text-[11px] font-medium opacity-70">
                      <span>¥{localFilters.priceRange[0].toLocaleString()}</span>
                      <span className="text-[10px] opacity-40">—</span>
                      <span>¥{localFilters.priceRange[1].toLocaleString()}</span>
                    </div>

                    {/* Range Inputs */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase opacity-60">
                          MIN
                        </label>
                        <input
                          type="number"
                          min={PRICE_MIN}
                          max={PRICE_MAX}
                          step={1000}
                          value={localFilters.priceRange[0]}
                          onChange={e => handlePriceRangeChange(0, e.target.value)}
                          className="w-full border border-black px-3 py-2 text-[13px] focus:outline-none bg-white rounded-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase opacity-60">
                          MAX
                        </label>
                        <input
                          type="number"
                          min={PRICE_MIN}
                          max={PRICE_MAX}
                          step={1000}
                          value={localFilters.priceRange[1]}
                          onChange={e => handlePriceRangeChange(1, e.target.value)}
                          className="w-full border border-black px-3 py-2 text-[13px] focus:outline-none bg-white rounded-none"
                        />
                      </div>
                    </div>

                    {/* Visual Range Slider */}
                    <div className="relative pt-2">
                      <div className="h-px bg-gray-200 w-full" />
                      <div
                        className="absolute top-2 h-px bg-black"
                        style={{
                          left: `${(localFilters.priceRange[0] / PRICE_MAX) * 100}%`,
                          right: `${100 - (localFilters.priceRange[1] / PRICE_MAX) * 100}%`
                        }}
                      />
                      <input
                        type="range"
                        min={PRICE_MIN}
                        max={PRICE_MAX}
                        step={1000}
                        value={localFilters.priceRange[0]}
                        onChange={e => handlePriceRangeChange(0, e.target.value)}
                        className="absolute top-0 left-0 w-full h-6 opacity-0 cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                      />
                      <input
                        type="range"
                        min={PRICE_MIN}
                        max={PRICE_MAX}
                        step={1000}
                        value={localFilters.priceRange[1]}
                        onChange={e => handlePriceRangeChange(1, e.target.value)}
                        className="absolute top-0 left-0 w-full h-6 opacity-0 cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                      />
                    </div>
                  </div>
                </section>

                {/* Color Filter */}
                <section>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-5">
                    COLOR
                  </h3>
                  <div className="space-y-3">
                    {COLOR_OPTIONS.map(color => {
                      const isChecked = localFilters.colors.includes(color.value);
                      return (
                        <label
                          key={color.value}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="w-4 h-4 border border-black flex items-center justify-center">
                            {isChecked && (
                              <div className="w-2.5 h-2.5 bg-black" />
                            )}
                          </div>
                          <div
                            className="w-5 h-5 border border-gray-300 rounded-full"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
                            {color.name}
                          </span>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleColorToggle(color.value)}
                            className="sr-only"
                          />
                        </label>
                      );
                    })}
                  </div>
                </section>

                {/* Stock Filter */}
                <section>
                  <h3 className="text-[10px] font-bold tracking-widest uppercase opacity-80 mb-5">
                    AVAILABILITY
                  </h3>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-black flex items-center justify-center">
                      {localFilters.inStockOnly && (
                        <div className="w-2.5 h-2.5 bg-black" />
                      )}
                    </div>
                    <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
                      In Stock Only
                    </span>
                    <input
                      type="checkbox"
                      checked={localFilters.inStockOnly}
                      onChange={e => setLocalFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                      className="sr-only"
                    />
                  </label>
                </section>
              </div>

              {/* Footer Actions */}
              <div className="sticky bottom-0 bg-white border-t border-black p-6 space-y-3">
                <button
                  onClick={handleClearAll}
                  className="w-full border border-black py-3 text-[11px] font-bold tracking-[0.2em] uppercase bg-white text-black hover:bg-gray-50 transition-all duration-300"
                >
                  CLEAR ALL
                </button>
                <button
                  onClick={handleApply}
                  className="w-full bg-black text-white py-3 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300"
                >
                  APPLY ({resultCount})
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterModal;
