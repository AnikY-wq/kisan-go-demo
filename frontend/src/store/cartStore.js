import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find((item) => item.product._id === product._id);

        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          items.push({ product, quantity });
        }

        set({ items: [...items] });
        get().calculateTotal();
      },

      removeItem: (productId) => {
        const items = get().items.filter((item) => item.product._id !== productId);
        set({ items });
        get().calculateTotal();
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const items = get().items.map((item) =>
          item.product._id === productId ? { ...item, quantity } : item
        );
        set({ items });
        get().calculateTotal();
      },

      calculateTotal: () => {
        const total = get().items.reduce((sum, item) => {
          return sum + item.product.price * item.quantity;
        }, 0);
        set({ total });
      },

      clearCart: () => {
        set({ items: [], total: 0 });
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'kisango-cart',
    }
  )
);

