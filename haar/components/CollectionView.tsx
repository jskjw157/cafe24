import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import FilterModal, { FilterOptions } from './FilterModal';

interface Product {
  id: number;
  name: string;
  price: string;
  priceNum: number;
  image: string;
  colors?: string[];
  showInfo?: boolean;
  category: string;
  colorTags: string[];
  inStock: boolean;
  createdAt: Date;
  popularity: number;
}

interface CollectionViewProps {
  onProductClick?: (productId: number) => void;
}

const products: Product[] = [
  { id: 1, name: "CURB CHAIN BRACELET", price: "¥85,000", priceNum: 85000, image: "https://images.unsplash.com/photo-1611085583191-a3b1a60d6c81?auto=format&fit=crop&q=80&w=600", category: "Bracelets", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-12-15'), popularity: 92 },
  { id: 2, name: "OVAL LINK CHAIN", price: "¥120,000", priceNum: 120000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600", category: "Necklaces", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-12-10'), popularity: 88 },
  { id: 3, name: "HEART PENDANT NECKLACE", price: "¥45,000", priceNum: 45000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600", category: "Necklaces", colorTags: ["gold"], inStock: true, createdAt: new Date('2024-12-01'), popularity: 85 },
  { id: 4, name: "SCREW RING", price: "¥32,000", priceNum: 32000, image: "https://images.unsplash.com/photo-1605100804763-247f67b3f416?auto=format&fit=crop&q=80&w=600", category: "Rings", colorTags: ["silver"], inStock: false, createdAt: new Date('2024-11-20'), popularity: 78 },
  { id: 5, name: "HEART RING", price: "¥28,000", priceNum: 28000, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=600", category: "Rings", colorTags: ["gold"], inStock: true, createdAt: new Date('2024-11-15'), popularity: 90 },
  { id: 6, name: "TEXTURED KEY CHAIN", price: "¥99,000", priceNum: 99000, image: "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&q=80&w=600", category: "Bracelets", colorTags: ["black"], inStock: true, createdAt: new Date('2024-12-20'), popularity: 95, showInfo: true },
  { id: 7, name: "LOGO ENGRAVED RING", price: "¥25,000", priceNum: 25000, image: "https://images.unsplash.com/photo-1515562141207-7a18b5ce3377?auto=format&fit=crop&q=80&w=600", category: "Rings", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-11-05'), popularity: 72 },
  { id: 8, name: "CASSETTE RING", price: "¥38,000", priceNum: 38000, image: "https://images.unsplash.com/photo-1630019011930-c62624ee7706?auto=format&fit=crop&q=80&w=600", category: "Rings", colorTags: ["black"], inStock: true, createdAt: new Date('2024-12-18'), popularity: 80 },
  { id: 9, name: "LETTER-BLOCK BRACELET", price: "¥27,500", priceNum: 27500, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600", category: "Bracelets", colorTags: ["silver", "gold"], inStock: true, createdAt: new Date('2024-12-22'), popularity: 98, colors: ['#ccc', '#ffd700'], showInfo: true },
  { id: 10, name: "CHAIN LINK NECKLACE", price: "¥78,000", priceNum: 78000, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=600", category: "Necklaces", colorTags: ["silver"], inStock: false, createdAt: new Date('2024-11-28'), popularity: 83 },
  { id: 11, name: "SPIKE EARRING", price: "¥42,000", priceNum: 42000, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=600", category: "Earrings", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-12-08'), popularity: 87 },
  { id: 12, name: "POW PENDANT", price: "¥55,000", priceNum: 55000, image: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&q=80&w=600", category: "Necklaces", colorTags: ["gold"], inStock: true, createdAt: new Date('2024-12-12'), popularity: 91 },
  { id: 13, name: "CRYSTAL RING", price: "¥35,000", priceNum: 35000, image: "https://images.unsplash.com/photo-1605100804763-247f67b3f416?auto=format&fit=crop&q=80&w=600", category: "Rings", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-12-05'), popularity: 76 },
  { id: 14, name: "CLASP BRACELET", price: "¥68,000", priceNum: 68000, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=600", category: "Bracelets", colorTags: ["black"], inStock: true, createdAt: new Date('2024-12-17'), popularity: 84 },
  { id: 15, name: "MINI HOOP EARRINGS", price: "¥38,000", priceNum: 38000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600", category: "Earrings", colorTags: ["gold"], inStock: true, createdAt: new Date('2024-12-03'), popularity: 89 },
  { id: 16, name: "DOUBLE CHAIN NECKLACE", price: "¥145,000", priceNum: 145000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600", category: "Necklaces", colorTags: ["silver"], inStock: true, createdAt: new Date('2024-12-25'), popularity: 99 },
];

const DEFAULT_FILTERS: FilterOptions = {
  sortBy: 'newest',
  categories: [],
  priceRange: [0, 150000],
  colors: [],
  inStockOnly: false
};

const CollectionView: React.FC<CollectionViewProps> = ({ onProductClick }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply category filter
    if (filters.categories.length > 0 && !filters.categories.includes('All Jewelry')) {
      result = result.filter(product =>
        filters.categories.includes(product.category)
      );
    }

    // Apply price range filter
    result = result.filter(product =>
      product.priceNum >= filters.priceRange[0] &&
      product.priceNum <= filters.priceRange[1]
    );

    // Apply color filter
    if (filters.colors.length > 0) {
      result = result.filter(product =>
        product.colorTags.some(color => filters.colors.includes(color))
      );
    }

    // Apply stock filter
    if (filters.inStockOnly) {
      result = result.filter(product => product.inStock);
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.priceNum - b.priceNum);
        break;
      case 'price-desc':
        result.sort((a, b) => b.priceNum - a.priceNum);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'popular':
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'newest':
      default:
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
    }

    return result;
  }, [filters]);

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.sortBy !== 'newest') count++;
    if (filters.categories.length > 0) count++;
    if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 150000) count++;
    if (filters.colors.length > 0) count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return (
    <div className="w-full bg-white text-black">
      {/* Top Header Section with White Background */}
      <div className="bg-white w-full pt-6 border-b border-gray-100">
        {/* Breadcrumb */}
        <div className="flex justify-center text-xs font-bold tracking-[0.15em] uppercase mb-10 opacity-70">
          <span>ALL ITEM / JEWELRY / FASHION JEWELRY / NEW IN</span>
        </div>

        {/* Brand Description */}
        <div className="max-w-5xl mx-auto px-8 mb-16 grid grid-cols-1 md:grid-cols-2 gap-16 text-xs font-medium leading-[1.7] tracking-[0.05em] opacity-80">
          <p>
            HAAR® began as an experimental line of jewelry — innovative pop art inspired designs capturing a distinct Tokyo aesthetic. The iconic trademarked POW® motif in particular received
          </p>
          <p>
            media coverage around the world. With apparel created as a canvas to complete the story, HAAR® evolved into designing unisex collections.
          </p>
        </div>

        {/* Filter / Sort Bar */}
        <div className="w-full px-6 flex justify-between items-center text-xs font-bold tracking-[0.15em] pb-3 opacity-90">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="hover:opacity-50 transition-opacity flex items-center gap-2"
          >
            FILTER & SORT
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 bg-black text-white text-[9px] font-bold rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
          <span className="text-[10px] opacity-60 font-medium tracking-wide">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'PRODUCT' : 'PRODUCTS'}
          </span>
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-gray-100">
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            onClick={() => onProductClick?.(product.id)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group relative aspect-square overflow-hidden cursor-pointer bg-white"
          >
            {/* Product Image */}
            <div className="w-full h-full flex items-center justify-center p-12 lg:p-16">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>

            {/* Stock Badge */}
            {!product.inStock && (
              <div className="absolute top-3 left-3 px-2 py-1 bg-black text-white text-[9px] font-bold tracking-widest">
                OUT OF STOCK
              </div>
            )}

            {/* Color Options - Minimal */}
            {product.colors && (
              <div className="absolute top-3 right-3 flex gap-1">
                {product.colors.map((c, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full border border-gray-200"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            )}

            {/* Product Info */}
            <div className={`absolute bottom-0 left-0 right-0 p-3 transition-opacity duration-300 ${product.showInfo ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-bold tracking-[0.08em] uppercase leading-tight">
                  {product.name}
                </span>
                <span className="text-[11px] font-semibold tracking-wide opacity-70">
                  {product.price}
                </span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Placeholder cells to complete the grid */}
        {filteredProducts.length % 4 !== 0 && [...Array(4 - (filteredProducts.length % 4))].map((_, i) => (
          <div
            key={`empty-${i}`}
            className="aspect-square bg-white"
          />
        ))}
      </div>

      {/* No Results Message */}
      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <p className="text-[11px] font-bold tracking-[0.15em] uppercase opacity-80 mb-4">
            NO PRODUCTS FOUND
          </p>
          <p className="text-[11px] opacity-60 mb-8">
            Try adjusting your filters to see more results
          </p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="border border-black px-6 py-3 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
          >
            CLEAR ALL FILTERS
          </button>
        </div>
      )}

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="flex justify-center items-center gap-5 mt-12 mb-20 text-xs font-bold tracking-[0.15em]">
          <button className="opacity-100">01</button>
          <button className="opacity-40 hover:opacity-100 transition-opacity">02</button>
          <span className="opacity-40">...</span>
          <button className="opacity-40 hover:opacity-100 transition-opacity">08</button>
          <button className="ml-2 hover:opacity-50 transition-opacity">{'>'}</button>
        </div>
      )}

      {/* Newsletter Section */}
      <section className="w-full flex flex-col items-center text-center py-20 bg-white border-t border-gray-100">
        <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-10 opacity-95">SUBSCRIBE TO THE NEWSLETTER</h3>
        <p className="text-xs leading-[1.7] mb-8 max-w-[420px] font-medium opacity-70 tracking-[0.03em]">
          To get exclusive access to our private promotion and to stay up to date on latest drops, limited edition collabs, and special offers.
        </p>

        <div className="w-full max-w-[480px] relative mb-6 px-6">
          <input
            type="email"
            placeholder="Email address"
            className="w-full border border-black p-3 text-[13px] focus:outline-none placeholder:opacity-40 placeholder:text-[13px]"
          />
          <button className="absolute right-10 top-1/2 -translate-y-1/2 text-xs font-bold tracking-[0.1em] uppercase hover:opacity-50 transition-opacity">SIGN UP</button>
        </div>

        <p className="text-[11px] leading-[1.6] opacity-70 max-w-[520px] px-6 font-medium">
          I have read the privacy policy and I consent to the processing of my personal data for marketing purposes. If you wish to unsubscribe from our newsletter, you may do so at any time by <button className="underline font-semibold">clicking here.</button>
        </p>
      </section>

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        currentFilters={filters}
        resultCount={filteredProducts.length}
      />
    </div>
  );
};

export default CollectionView;
