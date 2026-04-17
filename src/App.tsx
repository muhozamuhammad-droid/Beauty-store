import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Navigation';
import { GlowAdvisor } from './components/GlowAdvisor';
import { CartProvider } from './context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = window.location;
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-primary-50">
        <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 bg-primary-400 rounded-2xl flex items-center justify-center shadow-xl"
        >
            <div className="w-8 h-8 bg-white/20 rounded-full animate-ping" />
        </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="relative min-h-screen flex flex-col">
          <Navbar />
          
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/cart" element={<Cart />} />
                  {/* Fallback */}
                  <Route path="*" element={<Home />} />
                </Routes>
              </Suspense>
            </AnimatePresence>
          </main>

          <Footer />
          <GlowAdvisor />
        </div>
      </Router>
    </CartProvider>
  );
}
