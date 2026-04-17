import React from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { cn, formatPrice } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
    className?: string;
    key?: string | number;
}

export function ProductCard({ product, className }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <div className={cn("premium-card overflow-hidden group", className)}>
            <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-primary-100/50">
                <img 
                    src={product.images[0]} 
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-primary-50 text-stone-600 transition-colors">
                        <Heart className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="w-10 h-10 bg-stone-900 text-white rounded-full flex items-center justify-center shadow-md hover:bg-stone-800 transition-colors"
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                </div>
                {product.featured && (
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-900">
                        Featured
                    </span>
                )}
            </Link>
            
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-xs text-primary-500 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                        <Link to={`/product/${product.id}`} className="font-display text-lg font-semibold hover:text-primary-500 transition-colors">
                            {product.name}
                        </Link>
                    </div>
                    <p className="font-display font-medium text-lg">{formatPrice(product.price)}</p>
                </div>
                
                <div className="flex items-center gap-1.5 mb-4">
                    <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star 
                                key={i} 
                                className={cn("w-3 h-3", i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-stone-300")} 
                            />
                        ))}
                    </div>
                    <span className="text-xs text-stone-400">({product.reviewsCount})</span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium px-2 py-0.5 border border-primary-100 text-stone-500 rounded-full">
                        {product.skinType} Skin
                    </span>
                </div>
            </div>
        </div>
    );
}
