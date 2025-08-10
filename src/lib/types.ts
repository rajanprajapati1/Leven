export interface CartItemWithProduct {
  id: string;
  userId?: string;
  productId: string;
  quantity: number;
  size?: string;
  sessionId?: string;
  createdAt: Date;
  product?: {
    id: string;
    name: string;
    price: string;
    originalPrice?: string;
    images: string[];
    slug: string;
  };
}

export interface FilterState {
  category?: string;
  occasion?: string;
  fabric?: string;
  search?: string;
  priceRange?: [number, number];
  sortBy?: 'name' | 'price' | 'rating' | 'newest';
}
