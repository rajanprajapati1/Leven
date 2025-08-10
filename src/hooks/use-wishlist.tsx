import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WishlistItem {
  id: string;
  productId: string;
  addedAt: string;
}

interface WishlistState {
  items: WishlistItem[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  getWishlistCount: () => number;
}

function generateId(): string {
  return `wishlist_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (productId: string) => {
        const items = get().items;
        const existingItem = items.find(item => item?.productId === productId);
        
        if (!existingItem) {
          const newItem: WishlistItem = {
            id: generateId(),
            productId,
            addedAt: new Date().toISOString(),
          };
          
          set({ items: [...items, newItem] });
        }
      },

      removeFromWishlist: (productId: string) => {
        const items = get().items;
        set({ items: items.filter(item => item.productId !== productId) });
      },

      isInWishlist: (productId: string) => {
        return get().items.some(item => item.productId === productId);
      },

      clearWishlist: () => {
        set({ items: [] });
      },

      getWishlistCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'leven_wishlist',
    }
  )
);