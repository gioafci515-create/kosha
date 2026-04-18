import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const lineKey = (slug, color, size) => `${slug}::${color}::${size}`;

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),

      addItem: (item) => {
        const key = lineKey(item.slug, item.color, item.size);
        const existing = get().items.find((i) => i.key === key);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.key === key ? { ...i, qty: i.qty + (item.qty || 1) } : i,
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              { ...item, key, qty: item.qty || 1 },
            ],
          });
        }
      },

      removeItem: (key) =>
        set({ items: get().items.filter((i) => i.key !== key) }),

      updateQty: (key, qty) => {
        if (qty <= 0) {
          set({ items: get().items.filter((i) => i.key !== key) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.key === key ? { ...i, qty } : i,
          ),
        });
      },

      clear: () => set({ items: [] }),
    }),
    {
      name: 'kosha-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartCount = (state) =>
  state.items.reduce((sum, i) => sum + i.qty, 0);

export const selectCartSubtotal = (state) =>
  state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
