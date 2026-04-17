import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, ChevronRight, Check, Minus, Plus } from 'lucide-react';
import { getProductById } from '../services/productService';
import { Product, Review } from '../types';
import { useCart } from '../context/CartContext';
import { cn, formatPrice } from '../lib/utils';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth, handleFirestoreError } from '../lib/firebase';
import { AIPersonalization } from '../components/AIPersonalization';

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'desc' | 'ingredients' | 'usage' | 'results'>('desc');
    const [reviews, setReviews] = useState<Review[]>([]);
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
    const { addToCart } = useCart();

    useEffect(() => {
        if (!id) return;
        async function load() {
            setLoading(true);
            const data = await getProductById(id);
            setProduct(data);
            setLoading(false);

            // Track history
            const historyRaw = localStorage.getItem('glowera-history');
            const history: string[] = historyRaw ? JSON.parse(historyRaw) : [];
            const newHistory = [id, ...history.filter(h => h !== id)].slice(0, 10);
            localStorage.setItem('glowera-history', JSON.stringify(newHistory));
        }
        load();

        // Realtime reviews
        const q = query(collection(db, `products/${id}/reviews`), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate() || new Date()
            } as Review));
            setReviews(data);
        });

        return () => unsubscribe();
    }, [id]);

    const handleAddReview = async () => {
        if (!auth.currentUser || !id || !newReview.comment) return;
        try {
            await addDoc(collection(db, `products/${id}/reviews`), {
                productId: id,
                userId: auth.currentUser.uid,
                userName: auth.currentUser.displayName || 'Glow Club Member',
                rating: newReview.rating,
                comment: newReview.comment,
                createdAt: serverTimestamp()
            });
            setNewReview({ rating: 5, comment: '' });
        } catch (error) {
            handleFirestoreError(error, 'create', `products/${id}/reviews`);
        }
    };

    if (loading) return (
        <div className="page-transition flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
        </div>
    );

    if (!product) return (
        <div className="page-transition text-center">
            <h2 className="text-3xl font-display mb-4">Product not found</h2>
            <Link to="/shop" className="text-primary-500 border-b-2 border-primary-500">Back to shop</Link>
        </div>
    );

    return (
        <div className="page-transition bg-white">
            {/* Breadcrumbs */}
            <div className="max-w-7xl mx-auto px-6 mb-12 flex items-center gap-2 text-sm text-stone-400">
                <Link to="/" className="hover:text-primary-500">Home</Link>
                <ChevronRight className="w-4 h-4" />
                <Link to="/shop" className="hover:text-primary-500">Shop</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-stone-900 font-medium">{product.name}</span>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                {/* Images */}
                <div className="lg:col-span-7">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="aspect-square bg-primary-50 rounded-[48px] overflow-hidden"
                    >
                        <img 
                            src={product.images[0]} 
                            alt={product.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                    </motion.div>
                </div>

                {/* Details */}
                <div className="lg:col-span-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <span className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-xs font-bold uppercase tracking-wider">
                                {product.category}
                            </span>
                            <span className="text-xs text-stone-400 font-medium">| {product.skinType} Skin</span>
                        </div>
                        
                        <h1 className="font-display text-4xl md:text-5xl font-semibold text-stone-900 mb-4">{product.name}</h1>
                        
                        <div className="flex items-center gap-4 mb-8">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("w-4 h-4", i < 5 ? "fill-yellow-400 text-yellow-400" : "text-stone-200")} />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-stone-500 underline decoration-primary-200 cursor-pointer">{reviews.length} reviews</span>
                        </div>

                        <p className="font-display text-3xl font-medium mb-8">{formatPrice(product.price)}</p>
                        
                        <p className="text-stone-600 leading-relaxed mb-10 text-lg">
                            {product.description}
                        </p>

                        <div className="flex flex-col gap-6 mb-12">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-stone-200 rounded-full h-14 px-2">
                                    <button 
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-stone-50 rounded-full transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-12 text-center font-semibold">{quantity}</span>
                                    <button 
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-10 h-10 flex items-center justify-center hover:bg-stone-50 rounded-full transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <button 
                                    onClick={() => addToCart(product, quantity)}
                                    className="flex-1 h-14 btn-premium flex items-center justify-center gap-3 text-lg"
                                >
                                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                                </button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 border-t border-stone-100 pt-8">
                            <div className="text-center">
                                <Truck className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                                <p className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Free Shipping</p>
                            </div>
                            <div className="text-center">
                                <ShieldCheck className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                                <p className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Secure Payment</p>
                            </div>
                            <div className="text-center">
                                <RefreshCw className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                                <p className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Easy Returns</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Tabs Section */}
            <section className="bg-primary-50/50 py-24 px-6 border-y border-stone-100">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-center border-b border-stone-200 mb-12">
                         {(['desc', 'ingredients', 'usage', 'results'] as const).map((tab) => (
                             <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all relative",
                                    activeTab === tab ? "text-stone-900" : "text-stone-400 hover:text-stone-600"
                                )}
                             >
                                 {tab === 'desc' ? 'Overview' : tab}
                                 {activeTab === tab && (
                                     <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500" />
                                 )}
                             </button>
                         ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-stone-600 leading-loose"
                        >
                            {activeTab === 'desc' && <p className="text-lg">{product.description}</p>}
                            {activeTab === 'ingredients' && (
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {product.ingredients.map(ing => (
                                        <li key={ing} className="flex items-center gap-3">
                                            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
                                                <Check className="w-3 h-3 text-primary-500" />
                                            </div>
                                            {ing}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {activeTab === 'usage' && (
                                <div className="space-y-6">
                                    {product.usage.map((step, i) => (
                                        <div key={i} className="flex gap-6">
                                            <span className="font-display text-4xl font-bold text-primary-200">0{i+1}</span>
                                            <p className="pt-2">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'results' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                    {product.results.map(res => (
                                        <div key={res} className="bg-white p-8 rounded-[32px] shadow-sm">
                                            <p className="font-display font-semibold text-stone-900">{res}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4">
                        <h2 className="font-display text-4xl font-semibold mb-6">Customer Love</h2>
                        <div className="flex items-center gap-4 mb-2">
                            <span className="text-5xl font-display font-bold">4.9</span>
                            <div className="flex flex-col">
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <span className="text-xs text-stone-400 font-medium">Based on {reviews.length} reviews</span>
                            </div>
                        </div>

                        {auth.currentUser ? (
                            <div className="mt-12 bg-primary-50 p-8 rounded-[32px] border border-primary-100">
                                <h4 className="font-display font-semibold mb-4 text-stone-900">Write a Review</h4>
                                <div className="flex gap-2 mb-4">
                                    {[1, 2, 3, 4, 5].map(num => (
                                        <button 
                                            key={num} 
                                            onClick={() => setNewReview(prev => ({ ...prev, rating: num }))}
                                            className="hover:scale-125 transition-transform"
                                        >
                                            <Star className={cn("w-6 h-6", num <= newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-white fill-stone-200")} />
                                        </button>
                                    ))}
                                </div>
                                <textarea 
                                    placeholder="Your thoughts on this product..."
                                    value={newReview.comment}
                                    onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                                    className="w-full h-32 p-4 bg-white border border-primary-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all text-sm mb-4 resize-none"
                                />
                                <button 
                                    onClick={handleAddReview}
                                    className="w-full btn-premium py-4"
                                >
                                    Share Post
                                </button>
                            </div>
                        ) : (
                            <div className="mt-12 p-8 border border-stone-100 rounded-[32px] text-center">
                                <p className="text-stone-500 mb-4">Sign in to share your results!</p>
                                <button className="text-stone-900 font-bold border-b border-stone-900">Login to Review</button>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-8 space-y-8">
                        {reviews.length > 0 ? (
                            reviews.map((review) => (
                                <div key={review.id} className="border-b border-stone-100 pb-8 last:border-0">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">
                                                {review.userName[0]}
                                            </div>
                                            <div>
                                                <h5 className="font-semibold text-stone-900">{review.userName}</h5>
                                                <p className="text-xs text-stone-400">{review.createdAt.toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={cn("w-3 h-3", i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-stone-200")} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-stone-600 leading-relaxed italic">"{review.comment}"</p>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-stone-400 italic">
                                Be the first to share your glow!
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* AI Recommendations */}
            {product && <AIPersonalization currentProductId={product.id} title="Complete the Look" />}
        </div>
    );
}
