import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      slugs: [],
      isOpen: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),

      has: (slug) => get().slugs.includes(slug),
      toggleItem: (slug) => {
        const list = get().slugs;
        set({
          slugs: list.includes(slug)
            ? list.filter((s) => s !== slug)
            : [...list, slug],
        });
      },
      remove: (slug) =>
        set({ slugs: get().slugs.filter((s) => s !== slug) }),
      clear: () => set({ slugs: [] }),
    }),
    {
      name: 'kosha-wishlist',
      partialize: (state) => ({ slugs: state.slugs }),
    },
  ),
);
