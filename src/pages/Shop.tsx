import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { getProducts } from '../services/productService';
import { Product } from '../types';
import { cn } from '../lib/utils';

export default function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeSkinType, setActiveSkinType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', 'Skincare', 'Makeup', 'Body Care', 'Fragrance'];
    const skinTypes = ['All', 'Oily', 'Dry', 'Sensitive', 'Combination'];

    useEffect(() => {
        async function load() {
            setLoading(true);
            const data = await getProducts();
            setProducts(data);
            setLoading(false);
        }
        load();
    }, []);

    const filteredProducts = products.filter(p => {
        const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
        const matchesSkin = activeSkinType === 'All' || p.skinType === activeSkinType || p.skinType === 'All';
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSkin && matchesSearch;
    });

    return (
        <div className="page-transition min-h-screen bg-primary-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16 pt-12">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display text-5xl font-semibold text-stone-900 mb-6"
                    >
                        Our Beauty Collection
                    </motion.h1>
                    <p className="text-stone-500 text-lg max-w-2xl mx-auto">
                        Curated essentials for your natural era. Ethically made, scientifically proven, and girl-approved.
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="mb-12 flex flex-col lg:row gap-6 items-center justify-between">
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                    activeCategory === cat 
                                        ? "bg-stone-900 text-white shadow-lg" 
                                        : "bg-white text-stone-600 hover:bg-primary-100"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <input 
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-6 py-3 bg-white border border-primary-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all text-sm"
                            />
                        </div>
                        <div className="relative group">
                             <button className="flex items-center gap-2 px-6 py-3 bg-white border border-primary-100 rounded-full text-sm font-medium hover:bg-primary-100 transition-all">
                                Skin: {activeSkinType} <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-primary-50 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                                {skinTypes.map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setActiveSkinType(type)}
                                        className={cn(
                                            "w-full text-left px-4 py-2 rounded-xl text-sm transition-colors",
                                            activeSkinType === type ? "bg-primary-50 text-primary-600" : "hover:bg-primary-50"
                                        )}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="h-[450px] bg-white rounded-[32px] animate-pulse" />
                        ))}
                    </div>
                ) : filteredProducts.length > 0 ? (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {filteredProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </motion.div>
                ) : (
                    <div className="text-center py-24">
                        <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center text-primary-300 mx-auto mb-6">
                            <Search className="w-10 h-10" />
                        </div>
                        <h3 className="text-2xl font-display font-semibold mb-2">No products found</h3>
                        <p className="text-stone-500">Try adjusting your filters or search query.</p>
                        <button 
                            onClick={() => { setActiveCategory('All'); setActiveSkinType('All'); setSearchQuery(''); }}
                            className="mt-6 text-primary-500 font-bold border-b-2 border-primary-500"
                        >
                            Reset filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
