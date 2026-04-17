export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 'Skincare' | 'Makeup' | 'Body Care' | 'Fragrance';
    skinType: 'All' | 'Oily' | 'Dry' | 'Sensitive' | 'Combination';
    rating: number;
    reviewsCount: number;
    images: string[];
    ingredients: string[];
    usage: string[];
    results: string[];
    featured?: boolean;
    tags?: string[];
}

export interface Review {
    id: string;
    productId: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: Date;
}

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

export interface UserProfile {
    uid: string;
    email: string;
    displayName: string | null;
    photoURL: string | null;
    isAdmin: boolean;
    cart: CartItem[];
    wishlist: string[];
}

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'completed' | 'shipped' | 'cancelled';
    shippingAddress: string;
    createdAt: Date;
}
