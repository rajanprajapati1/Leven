import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: string;
  originalPrice?: string;
  quantity: number;
  size?: string;
  color?: string;
  fabric?: string;
  addedAt: string;
}

interface CartState {
  sessionId: string;
  items: CartItem[];
  addToCart: (product: {
    id: string;
    name: string;
    images: string[];
    price: string;
    originalPrice?: string;
    color?: string;
    fabric?: string;
  }, quantity: number, size?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getTotalAmount: () => number;
  getCartItems: () => CartItem[];
  isInCart: (productId: string, size?: string) => boolean;
}

function generateCartItemId(): string {
  return `cart_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      sessionId: Math.random().toString(36).substring(2, 15),
      items: [],

      addToCart: (product, quantity, size) => {
        const items = get().items;
        const existingItem = items.find(
          item => item.productId === product.id && item.size === size
        );

        if (existingItem) {
          // Update quantity if item already exists
          set({
            items: items.map(item =>
              item.id === existingItem.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          // Add new item
          const newItem: CartItem = {
            id: generateCartItemId(),
            productId: product.id,
            productName: product.name,
            productImage: product.images[0] || '',
            price: product.price,
            originalPrice: product.originalPrice,
            quantity,
            size,
            color: product.color,
            fabric: product.fabric,
            addedAt: new Date().toISOString(),
          };

          set({ items: [...items, newItem] });
        }
      },

      removeFromCart: (itemId: string) => {
        const items = get().items;
        set({ items: items.filter(item => item.id !== itemId) });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }

        const items = get().items;
        set({
          items: items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalAmount: () => {
        return get().items.reduce((total, item) => {
          const price = parseFloat(item.price.replace(/[₹,]/g, ''));
          return total + (price * item.quantity);
        }, 0);
      },

      getCartItems: () => {
        return get().items;
      },

      isInCart: (productId: string, size?: string) => {
        return get().items.some(item => 
          item.productId === productId && item.size === size
        );
      },
    }),
    {
      name: 'leven_cart',
    }
  )
);
