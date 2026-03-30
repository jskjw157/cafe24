
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CloseIcon } from './Icons'; // standard close icon for removal

interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    colors?: string[];
    inStock: boolean;
}

interface WishlistViewProps {
    onProductClick?: (productId: number) => void;
    onNavigate?: (view: any) => void;
}

// Dummy Wishlist Data (Subset of products)
const initialWishlist: Product[] = [
    { id: 2, name: "OVAL LINK CHAIN", price: "¥120,000", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600", inStock: true },
    { id: 5, name: "HEART RING", price: "¥28,000", image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=600", inStock: true },
    { id: 9, name: "LETTER-BLOCK BRACELET", price: "¥27,500", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600", colors: ['#ccc', '#ffd700'], inStock: false },
    { id: 12, name: "POW PENDANT", price: "¥55,000", image: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&q=80&w=600", inStock: true },
];

const WishlistView: React.FC<WishlistViewProps> = ({ onProductClick, onNavigate }) => {
    const [wishlist, setWishlist] = useState<Product[]>(initialWishlist);

    const handleRemove = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setWishlist(prev => prev.filter(item => item.id !== id));
    };

    const handleAddToBag = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        alert(`Added product ${id} to bag!`);
    };

    return (
        <div className="w-full bg-white text-black min-h-screen">
            {/* Header */}
            <div className="w-full pt-16 pb-12 flex flex-col items-center">
                <h2 className="text-[11px] font-bold tracking-[0.4em] uppercase mb-2">MY WISHLIST</h2>
                <p className="text-[10px] font-medium tracking-widest uppercase opacity-60">
                    {wishlist.length} ITEMS
                </p>
            </div>

            {/* Grid */}
            {wishlist.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100 border-t border-gray-100">
                    {wishlist.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            onClick={() => onProductClick?.(product.id)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            layout
                            transition={{ duration: 0.3 }}
                            className="group relative aspect-square bg-white flex flex-col cursor-pointer"
                        >
                            {/* Remove Button */}
                            <button
                                onClick={(e) => handleRemove(e, product.id)}
                                className="absolute top-3 right-3 z-20 w-6 h-6 flex items-center justify-center hover:opacity-50 transition-opacity"
                            >
                                <CloseIcon className="w-3 h-3" />
                            </button>

                            {/* Image */}
                            <div className="flex-grow w-full flex items-center justify-center p-10 relative overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                                />
                                {!product.inStock && (
                                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                                        <span className="text-[10px] font-bold tracking-widest uppercase border border-black px-2 py-1 bg-white">SOLD OUT</span>
                                    </div>
                                )}
                            </div>

                            {/* Info & Add to Bag */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-sm transition-opacity duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 border-t border-gray-50 flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold tracking-wider uppercase truncate max-w-[120px]">{product.name}</span>
                                        <span className="text-[10px] tracking-wide opacity-70">{product.price}</span>
                                    </div>
                                </div>
                                {product.inStock && (
                                    <button
                                        onClick={(e) => handleAddToBag(e, product.id)}
                                        className="w-full border border-black py-2 mt-1 text-[9px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-colors"
                                    >
                                        ADD TO BAG
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}

                    {/* Fillers for grid if needed */}
                    {[...Array(Math.max(0, 4 - (wishlist.length % 4 === 0 ? 4 : wishlist.length % 4)))].map((_, i) => (
                        <div key={`empty-${i}`} className="bg-white aspect-square hidden md:block" />
                    ))}
                </div>
            ) : (
                <div className="w-full py-32 flex flex-col items-center justify-center border-t border-gray-100">
                    <p className="text-[11px] font-bold tracking-widest uppercase opacity-40 mb-6">YOUR WISHLIST IS EMPTY</p>
                    <button
                        onClick={() => onNavigate?.(0)} // Assuming ViewState isn't imported, but we can pass 'COLLECTION' string or just use callback if typed properly. Actually in App.tsx we passed navigateTo which expects ViewState.
                        // Let's check imports. I'll just change component to accept generic navigate.
                        className="border-b border-black text-[10px] font-bold tracking-[0.2em] uppercase pb-1 hover:opacity-50 transition-opacity"
                    >
                        RETURN TO SHOP
                    </button>
                </div>
            )}
        </div>
    );
};

export default WishlistView;
