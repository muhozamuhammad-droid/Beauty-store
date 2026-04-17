import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from '../types';
import { getProducts } from '../services/productService';
import { ProductCard } from './ProductCard';
import { cn } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = 'gemini-3-flash-preview';

interface AIPersonalizationProps {
  currentProductId?: string;
  title?: string;
}

export function AIPersonalization({ currentProductId, title = "Curated Just For You" }: AIPersonalizationProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchRecommendations() {
      setLoading(true);
      setError(false);
      try {
        const allProducts = await getProducts();
        const historyRaw = localStorage.getItem('glowera-history');
        const history: string[] = historyRaw ? JSON.parse(historyRaw) : [];
        
        // Exclude current product and limit history
        const relevantHistory = history.filter(id => id !== currentProductId).slice(0, 5);
        
        // If history is empty, just pick some featured ones or random
        if (relevantHistory.length === 0 && !currentProductId) {
          setRecommendations(allProducts.filter(p => p.featured).slice(0, 3));
          setLoading(false);
          return;
        }

        const viewedProducts = allProducts.filter(p => relevantHistory.includes(p.id));
        const currentProduct = allProducts.find(p => p.id === currentProductId);

        const prompt = `
          Based on the user's browsing history and interest, recommend exactly 3 products from the catalog.
          User's recently viewed products: ${JSON.stringify(viewedProducts.map(p => ({ 
            name: p.name, 
            tags: p.tags, 
            category: p.category 
          })))}
          ${currentProduct ? `They are currently looking at: ${JSON.stringify({ 
            name: currentProduct.name, 
            tags: currentProduct.tags, 
            category: currentProduct.category 
          })}` : ''}

          Catalog available: ${JSON.stringify(allProducts.map(p => ({ 
            id: p.id, 
            name: p.name, 
            tags: p.tags, 
            category: p.category 
          })))}

          Return only the IDs of the 3 recommended products in a JSON array.
        `;

        const response = await ai.models.generateContent({
          model: MODEL_NAME,
          contents: [{ parts: [{ text: prompt }] }],
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        });

        const recommendedIds: string[] = JSON.parse(response.text || "[]");
        const finalRecs = allProducts.filter(p => recommendedIds.includes(p.id)).slice(0, 3);
        
        // Fallback if AI fails or returns weird stuff
        if (finalRecs.length === 0) {
           setRecommendations(allProducts.filter(p => p.featured && p.id !== currentProductId).slice(0, 3));
        } else {
           setRecommendations(finalRecs);
        }
      } catch (err) {
        console.error("AI Personalization Error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [currentProductId]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <Loader2 className="w-8 h-8 text-primary-400 animate-spin mx-auto mb-4" />
        <p className="text-stone-400 font-display italic">Glow Advisor is curating your personalized collection...</p>
      </div>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary-100/20 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">
              <Sparkles className="w-4 h-4" /> Personalized Era
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-stone-900">{title}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
