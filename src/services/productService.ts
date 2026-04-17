import { collection, getDocs, doc, getDoc, query, where, limit, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';

const PRODUCTS_COLLECTION = 'products';

export async function getProducts(category?: string, skinType?: string): Promise<Product[]> {
    try {
        let q = collection(db, PRODUCTS_COLLECTION);
        // Simplification: In a real app we'd composite filters but Firestore needs indexes for that.
        // We'll filter in-memory for this demo if needed or do simple queries.
        const snapshot = await getDocs(q);
        let products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        
        if (category) products = products.filter(p => p.category === category);
        if (skinType) products = products.filter(p => p.skinType === skinType || p.skinType === 'All');
        
        return products;
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export async function getProductById(id: string): Promise<Product | null> {
    try {
        const docRef = doc(db, PRODUCTS_COLLECTION, id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Product;
        }
        return null;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export async function getFeaturedProducts(): Promise<Product[]> {
    try {
        const q = query(collection(db, PRODUCTS_COLLECTION), where('featured', '==', true), limit(6));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    } catch (error) {
        console.error("Error fetching featured products:", error);
        return [];
    }
}

// Helper to seed data if empty
export async function seedProducts() {
    const existing = await getProducts();
    if (existing.length > 0) return;

    const mockProducts: Omit<Product, 'id'>[] = [
        {
            name: "Velvet Silk Lipstick",
            description: "A weightless, ultra-pigmented lipstick that delivers a soft-focus, silk-smooth finish. Formulated with botanical oils to keep lips hydrated for 12 hours.",
            price: 15,
            category: "Makeup",
            skinType: "All",
            rating: 5.0,
            reviewsCount: 42,
            images: ["https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800"],
            ingredients: ["Rosehip Oil", "Vitamin E", "Silk Proteins"],
            usage: ["Glide directly across lips.", "Blot with a tissue for a matte look."],
            results: ["Highly pigmented", "Non-drying", "Long-lasting"],
            featured: true,
            tags: ["bold", "creamy", "hydrating", "plum", "glamour"]
        },
        {
            name: "Cloud Cream",
            description: "A lightweight, whipped moisturizer that feels like a hug for your skin. Infused with hyaluronic acid and marshmallow root.",
            price: 32,
            category: "Skincare",
            skinType: "All",
            rating: 4.8,
            reviewsCount: 124,
            images: ["https://picsum.photos/seed/cream/800/800"],
            ingredients: ["Hyaluronic Acid", "Marshmallow Root", "Aloe Vera"],
            usage: ["Apply to clean skin morning and night.", "Massage in upward circular motions."],
            results: ["Instant hydration", "Plumper looking skin", "Reduces redness"],
            featured: true,
            tags: ["daily", "gentle", "hydrating", "fluffy"]
        },
        {
            name: "Lumi Glow Serum",
            description: "The ultimate radiance booster. Our Vitamin C and Niacinamide blend brightens dark spots and evens out skin tone.",
            price: 48,
            category: "Skincare",
            skinType: "All",
            rating: 4.9,
            reviewsCount: 89,
            images: ["https://picsum.photos/seed/serum/800/800"],
            ingredients: ["15% Vitamin C", "Niacinamide", "Glycerin"],
            usage: ["Apply 2-3 drops after cleansing.", "Follow with SPF during the day."],
            results: ["Brighter complexion", "Faded dark spots", "Improved texture"],
            featured: true,
            tags: ["brightening", "potent", "morning", "glow"]
        },
        {
            name: "Petal Plumper",
            description: "A sheer, non-sticky lip gloss that provides high shine and a gentle plumping effect with a hint of rose.",
            price: 18,
            category: "Makeup",
            skinType: "All",
            rating: 4.7,
            reviewsCount: 256,
            images: ["https://picsum.photos/seed/gloss/800/800"],
            ingredients: ["Peppermint Oil", "Vitamin E", "Shea Butter"],
            usage: ["Apply directly to lips.", "Can be worn alone or over lipstick."],
            results: ["Glossy finish", "Softened lips", "Subtle volume"],
            featured: true,
            tags: ["glossy", "shimmer", "pink", "casual"]
        },
        {
            name: "Dewy Mist",
            description: "Instantly refresh your glow anywhere. A cooling mist of rose water and cucumber to hydrate and set makeup.",
            price: 24,
            category: "Skincare",
            skinType: "Sensitive",
            rating: 4.6,
            reviewsCount: 167,
            images: ["https://picsum.photos/seed/mist/800/800"],
            ingredients: ["Rose Water", "Cucumber Extract", "Witch Hazel"],
            usage: ["Shake well before use.", "Spray from 6 inches away."],
            results: ["Refreshed skin", "Set makeup", "Calm feeling"],
            featured: false,
            tags: ["refreshing", "travel", "soothing"]
        },
         {
            name: "Velvet Cleanser",
            description: "A gentle milky cleanser that removes impurities without stripping your natural oils. Perfect for a clean slate.",
            price: 26,
            category: "Skincare",
            skinType: "Dry",
            rating: 4.8,
            reviewsCount: 112,
            images: ["https://picsum.photos/seed/cleanser/800/800"],
            ingredients: ["Oat Milk", "Chamomile", "Probiotics"],
            usage: ["Apply to damp skin.", "Rinse with lukewarm water."],
            results: ["Clean skin", "Soft touch", "No tightness"],
            featured: true,
            tags: ["milky", "calming", "night", "cleansing"]
        }
    ];

    for (const p of mockProducts) {
        try {
            await addDoc(collection(db, PRODUCTS_COLLECTION), p);
        } catch (err) {
            console.warn("Seeding skipped: No write permissions."); 
            break;
        }
    }
}
