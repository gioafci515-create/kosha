import { create } from 'zustand';

export const useUiStore = create((set) => ({
  mobileMenuOpen: false,
  megaMenu: null,
  searchOpen: false,
  filterDrawerOpen: false,

  toggleMobileMenu: () =>
    set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),

  openMegaMenu: (key) => set({ megaMenu: key }),
  closeMegaMenu: () => set({ megaMenu: null }),

  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),

  openFilters: () => set({ filterDrawerOpen: true }),
  closeFilters: () => set({ filterDrawerOpen: false }),
}));
