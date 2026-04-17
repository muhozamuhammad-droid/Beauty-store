import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, Leaf, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { getFeaturedProducts, seedProducts } from '../services/productService';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';

import { AIPersonalization } from '../components/AIPersonalization';

export default function Home() {
    const [featured, setFeatured] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            await seedProducts(); // Seed if empty
            const data = await getFeaturedProducts();
            setFeatured(data);
            setLoading(false);
        }
        load();
    }, []);

    const promoLipstick = featured.find(p => p.name === "Velvet Silk Lipstick");
    const otherFeatured = featured.filter(p => p.name !== "Velvet Silk Lipstick").slice(0, 3);

    const benefits = [
        { icon: Leaf, title: "Natural Ingredients", desc: "100% vegan and cruelty-free formulas." },
        { icon: ShieldCheck, title: "Affordable Luxury", desc: "Premium skincare that won't break the bank." },
        { icon: Truck, title: "Fast Delivery", desc: "Free shipping on all orders over $50." },
    ];

    const testimonials = [
        { name: "Sophie M.", role: "Skincare Enthusiast", text: "GlowEra changed my morning routine. The Cloud Cream is literally like a dream on my skin!", rating: 5 },
        { name: "Elena R.", role: "Professional Makeup Artist", text: "The Petal Plumper is the only gloss I carry in my kit now. High shine without the stickiness.", rating: 5 },
        { name: "Maya T.", role: "Student", text: "Finally found products that work for my sensitive skin. GlowEra is a game changer for real.", rating: 4 },
    ];

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden glow-gradient">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://picsum.photos/seed/beauty-glow/1920/1080?blur=4" 
                        alt="" 
                        className="w-full h-full object-cover opacity-20"
                        referrerPolicy="no-referrer"
                    />
                </div>
                
                <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold uppercase tracking-widest mb-6">
                                <Sparkles className="w-4 h-4" /> Discover Your Glow
                            </span>
                            <h1 className="font-display text-5xl md:text-8xl font-semibold text-stone-900 leading-[0.9] tracking-tighter mb-8 max-w-2xl">
                                Glow Naturally. <br />
                                <span className="text-primary-500 italic">Feel Confident</span> <br />
                                Every Day.
                            </h1>
                            <p className="text-stone-600 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
                                Premium beauty products designed to enhance your natural glow. Experience clinical results with a gentle touch.
                            </p>
                            <div className="flex flex-col sm:row gap-4 justify-center md:justify-start">
                                <Link to="/shop" className="btn-premium flex items-center justify-center gap-2 px-10 py-4 text-lg">
                                    Shop Now <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link to="/about" className="btn-outline flex items-center justify-center px-10 py-4 text-lg bg-white/50 backdrop-blur-sm">
                                    Explore Story
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    <div className="flex-1 relative hidden lg:block">
                         <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative z-10"
                         >
                            <img 
                                src="https://picsum.photos/seed/face/800/1000" 
                                alt="Glowera Face" 
                                className="w-[450px] aspect-[4/5] object-cover rounded-[100px] shadow-2xl border-[12px] border-white"
                                referrerPolicy="no-referrer"
                            />
                            {/* Floating decorative elements */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-50 animate-pulse" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-100 rounded-full blur-3xl opacity-50 animate-pulse [animation-delay:1s]" />
                         </motion.div>
                    </div>
                </div>
            </section>

            {/* Promo Section: Lipstick */}
            {promoLipstick && (
                <section className="py-24 px-6 bg-primary-100/30">
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1"
                        >
                            <span className="inline-block px-4 py-1.5 bg-stone-900 text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                                Seasonal Promo 💄
                            </span>
                            <h2 className="font-display text-5xl md:text-7xl font-semibold text-stone-900 mb-8 leading-[0.9] tracking-tighter transition-all">
                                {promoLipstick.name}
                            </h2>
                            <p className="text-stone-600 text-xl mb-10 leading-relaxed max-w-xl italic">
                                "{promoLipstick.description}"
                            </p>
                            <div className="flex items-center gap-6 mb-12">
                                <span className="text-4xl font-display font-bold text-stone-900">{formatPrice(promoLipstick.price)}</span>
                                <span className="text-xl text-stone-400 line-through font-display">$28.00</span>
                                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-bold uppercase tracking-widest">
                                    Limited Deal
                                </span>
                            </div>
                            <Link to={`/product/${promoLipstick.id}`} className="btn-premium px-12 py-5 text-xl inline-flex items-center gap-3">
                                Claim My Shade <ArrowRight className="w-6 h-6" />
                            </Link>
                        </motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1 relative"
                        >
                            <div className="aspect-[4/5] overflow-hidden rounded-[80px] shadow-3xl border-[20px] border-white relative z-10">
                                <img 
                                    src={promoLipstick.images[0]} 
                                    alt="Velvet Silk Lipstick" 
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            {/* Decorative circles */}
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-300/30 rounded-full blur-[100px] -z-10 animate-pulse" />
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-pink-300/30 rounded-full blur-[100px] -z-10 animate-pulse" />
                        </motion.div>
                    </div>
                </section>
            )}

            {/* AI Personalization Section */}
            <AIPersonalization />

            {/* Benefits Section */}
            <section className="py-24 bg-white px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="text-center group"
                        >
                            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mx-auto mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                                <benefit.icon className="w-8 h-8" />
                            </div>
                            <h3 className="font-display text-xl font-semibold mb-3 text-stone-900">{benefit.title}</h3>
                            <p className="text-stone-500">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-24 px-6 glow-gradient">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:row items-end justify-between mb-16 gap-6">
                        <div className="text-center md:text-left">
                            <h2 className="font-display text-4xl md:text-5xl font-semibold text-stone-900 mb-4 tracking-tight">Best Sellers</h2>
                            <p className="text-stone-500 text-lg">Our community's favorite tools for that everyday glow.</p>
                        </div>
                        <Link to="/shop" className="text-stone-900 font-semibold border-b-2 border-primary-400 pb-1 flex items-center gap-2 hover:text-primary-500 hover:border-primary-500 transition-all">
                            View all products <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="h-[400px] w-full bg-stone-200 animate-pulse rounded-[32px]" />
                            ))
                        ) : (
                            featured.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-stone-900 text-white px-6 relative overflow-hidden">
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px]" />
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <span className="text-primary-400 font-bold tracking-[0.2em] uppercase text-sm">Real Results</span>
                        <h2 className="font-display text-4xl md:text-6xl font-semibold mt-4">Why our Glow Club loves us</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={t.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[40px]"
                            >
                                <div className="flex gap-1 mb-6">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-primary-400 text-primary-400" />
                                    ))}
                                </div>
                                <p className="text-stone-300 text-lg leading-relaxed mb-8 italic">"{t.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary-100/10 rounded-full flex items-center justify-center text-primary-400 font-bold">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{t.name}</h4>
                                        <p className="text-sm text-stone-500">{t.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-br from-primary-200 to-pink-300 rounded-[50px] p-12 md:p-24 text-center relative overflow-hidden group shadow-2xl">
                         <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="relative z-10"
                         >
                            <h2 className="font-display text-4xl md:text-7xl font-semibold text-stone-900 mb-8 leading-tight max-w-3xl mx-auto">
                                Ready to embrace your <br />
                                <span className="text-white italic">Natural Era?</span>
                            </h2>
                            <p className="text-stone-800 text-lg md:text-xl mb-12 opacity-80 max-w-2xl mx-auto">
                                Join over 50,000 women who started their self-love journey with GlowEra. Get 10% off your first beauty haul.
                            </p>
                            <Link to="/shop" className="btn-premium px-12 py-5 text-xl shadow-xl hover:shadow-2xl transition-all">
                                Get Started
                            </Link>
                         </motion.div>
                         {/* Abstract shapes */}
                         <div className="absolute top-10 left-10 w-24 h-24 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
                         <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/20 rounded-full blur-3xl group-hover:translate-x-10 transition-transform duration-1000" />
                    </div>
                </div>
            </section>
        </div>
    );
}
