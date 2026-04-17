import React from 'react';
import { motion } from 'motion/react';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, CreditCard, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, cn } from '../lib/utils';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();

    if (itemCount === 0) {
        return (
            <div className="page-transition min-h-[80vh] flex flex-col items-center justify-center px-6">
                <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center text-primary-300 mb-8">
                    <ShoppingBag className="w-12 h-12" />
                </div>
                <h1 className="font-display text-4xl font-semibold mb-4 text-stone-900">Your cart is empty</h1>
                <p className="text-stone-500 mb-10 text-center max-w-md">
                    Looking for a glow up? Our best sellers are waiting to transform your routine.
                </p>
                <Link to="/shop" className="btn-premium px-12 py-4 flex items-center gap-2">
                    Browse Collection <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        );
    }

    return (
        <div className="page-transition bg-primary-50">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-8">
                    <h1 className="font-display text-4xl font-semibold mb-12 text-stone-900">Your Beauty Haul ({itemCount})</h1>
                    
                    <div className="space-y-6">
                        {cart.map((item) => (
                            <motion.div 
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="premium-card p-6 flex flex-col sm:row items-center gap-8 relative"
                            >
                                <Link to={`/product/${item.id}`} className="w-32 h-32 bg-primary-50 rounded-2xl overflow-hidden shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </Link>

                                <div className="flex-1 text-center sm:text-left">
                                    <Link to={`/product/${item.id}`} className="font-display text-xl font-semibold hover:text-primary-500 transition-colors mb-2 block">
                                        {item.name}
                                    </Link>
                                    <p className="text-stone-500 text-sm mb-4">Unit Price: {formatPrice(item.price)}</p>
                                    
                                    <div className="flex items-center justify-center sm:justify-start gap-4">
                                        <div className="flex items-center border border-stone-200 rounded-full px-2 h-10">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 transition-colors"
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 transition-colors"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <button 
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-stone-400 hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="font-display font-medium text-xl">{formatPrice(item.price * item.quantity)}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Summary */}
                <div className="lg:col-span-4">
                    <div className="premium-card p-10 lg:sticky lg:top-32">
                        <h3 className="font-display text-2xl font-semibold mb-8 border-b border-primary-50 pb-6">Order Summary</h3>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-stone-500">
                                <span>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between text-stone-500">
                                <span>Shipping</span>
                                <span className={cn(total > 50 ? "text-green-500 font-bold" : "")}>
                                    {total > 50 ? "FREE" : formatPrice(5.99)}
                                </span>
                            </div>
                            <div className="flex justify-between text-stone-500">
                                <span>Tax (Calculated at checkout)</span>
                                <span>--</span>
                            </div>
                            <div className="pt-4 border-t border-primary-50 flex justify-between items-center">
                                <span className="font-display font-bold text-xl">Total</span>
                                <span className="font-display font-bold text-2xl text-primary-500">
                                    {formatPrice(total > 50 ? total : total + 5.99)}
                                </span>
                            </div>
                        </div>

                        <button className="w-full btn-premium py-5 flex items-center justify-center gap-3 mb-6 shadow-xl shadow-stone-900/10">
                            <CreditCard className="w-5 h-5" /> Checkout Now
                        </button>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-xs text-stone-400">
                                <ShieldCheck className="w-4 h-4 text-green-500" />
                                <span>Secure, encrypted payment gateway</span>
                            </div>
                            <div className="p-4 bg-primary-50 rounded-2xl">
                                <p className="text-xs text-stone-500 leading-relaxed italic">
                                    "Your order is expected to arrive within 3-5 business days. We can't wait for you to experience the glow!"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
