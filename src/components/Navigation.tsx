import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-tr from-primary-400 to-primary-200 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-12">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="font-display text-2xl font-semibold tracking-tight text-stone-900">GlowEra</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "font-medium transition-colors hover:text-primary-500",
                location.pathname === link.path ? "text-primary-500" : "text-stone-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-primary-100 rounded-full transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          
          {user ? (
            <button 
              onClick={() => signOut(auth)}
              className="flex items-center gap-2 p-1 pl-1 pr-3 hover:bg-primary-100 rounded-full transition-colors border border-primary-200"
            >
               <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-white" />
               <span className="text-sm font-medium text-stone-700 hidden lg:block">Sign out</span>
            </button>
          ) : (
            <button onClick={handleLogin} className="p-2 hover:bg-primary-100 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
          )}

          <Link to="/cart" className="p-2 hover:bg-primary-100 rounded-full transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-4 h-4 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">0</span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display text-2xl font-semibold">GlowEra</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-6 ">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-medium border-b border-primary-100 pb-4"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-primary-100 pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary-400 rounded-lg flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display text-xl font-semibold tracking-tight">GlowEra</span>
          </Link>
          <p className="text-stone-500 leading-relaxed mb-6">
            Premium beauty products designed to enhance your natural glow. We believe confidence is the best thing you can wear.
          </p>
          <div className="flex gap-4">
            {/* Social Icons would go here */}
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 hover:bg-primary-500 hover:text-white transition-all cursor-pointer">
              <span className="font-bold text-xs uppercase">IG</span>
            </div>
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 hover:bg-primary-500 hover:text-white transition-all cursor-pointer">
              <span className="font-bold text-xs uppercase">TT</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-display font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-stone-500">
             <li><Link to="/shop" className="hover:text-primary-500 transition-colors">Shop All</Link></li>
             <li><Link to="/about" className="hover:text-primary-500 transition-colors">Our Story</Link></li>
             <li><Link to="/shipping" className="hover:text-primary-500 transition-colors">Shipping & Returns</Link></li>
             <li><Link to="/faq" className="hover:text-primary-500 transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
           <h4 className="font-display font-semibold mb-6">Contact Us</h4>
           <ul className="space-y-4 text-stone-500">
              <li>hello@glowera.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Beauty Blvd, CA 90210</li>
           </ul>
        </div>

        <div>
           <h4 className="font-display font-semibold mb-6">Join the Glow Club</h4>
           <p className="text-stone-500 mb-6">Subscribe for skincare tips and 10% off your first order!</p>
           <form className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-6 py-4 bg-primary-50 border border-primary-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all"
              />
              <button className="absolute right-2 top-2 px-4 py-2 bg-stone-900 text-white rounded-full text-sm font-medium hover:bg-stone-800 transition-colors">
                Join
              </button>
           </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-primary-100 flex flex-col md:row items-center justify-between gap-6 text-sm text-stone-400">
        <p>© 2026 GlowEra Beauty. All rights reserved.</p>
        <div className="flex gap-8">
           <Link to="/privacy" className="hover:text-primary-500 transition-colors">Privacy Policy</Link>
           <Link to="/terms" className="hover:text-primary-500 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
