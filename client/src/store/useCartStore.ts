import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product } from '@/types/product';

// SSR-safe storage that only accesses localStorage on the client
const safeStorage = {
  getItem: (name: string) => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(name);
  },
  setItem: (name: string, value: string) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(name, value);
  },
  removeItem: (name: string) => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(name);
  },
};

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartCoupon {
  code: string;
  discount: number;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  coupon: CartCoupon | null;
  
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  calculateTotals: () => void;
  setCoupon: (coupon: CartCoupon | null) => void;
  clearCoupon: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      subtotal: 0,
      coupon: null,

      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.product._id === product._id);

        if (existingItem) {
          const updatedItems = items.map(item =>
            item.product._id === product._id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          set({ items: updatedItems });
        } else {
          set({ items: [...items, { product, quantity }] });
        }

        get().calculateTotals();
      },

      removeItem: (productId) => {
        const { items } = get();
        const updatedItems = items.filter(item => item.product._id !== productId);
        set({ items: updatedItems });
        get().calculateTotals();
      },

      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }

        const { items } = get();
        const updatedItems = items.map(item =>
          item.product._id === productId
            ? { ...item, quantity }
            : item
        );
        set({ items: updatedItems });
        get().calculateTotals();
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          subtotal: 0,
          coupon: null,
        });
      },

      getItemQuantity: (productId) => {
        const { items } = get();
        const item = items.find(item => item.product._id === productId);
        return item ? item.quantity : 0;
      },

      calculateTotals: () => {
        const { items } = get();
        const totalItems = items.reduce((total, item) => total + item.quantity, 0);
        const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

        set({
          totalItems,
          subtotal,
        });
      },

      setCoupon: (coupon) => {
        set({ coupon });
      },

      clearCoupon: () => {
        set({ coupon: null });
      },
    }),
    {
      name: 'shopping-cart',
      storage: createJSONStorage(() => safeStorage),
    }
  )
);

