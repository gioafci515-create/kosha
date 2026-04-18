# Kosha

Quiet menswear storefront. React + Vite + Tailwind. Editorial inspired by Buck Mason.

## Stack

- Vite 8 + React 19 (JavaScript)
- Tailwind CSS v3 with custom Kosha tokens (bone / cream / ink / clay / sand / olive / rust / mist)
- React Router v7
- Zustand (cart + wishlist) with `localStorage` persist
- Framer Motion, lucide-react icons
- Google Fonts — Cormorant Garamond (display), Inter (body)

## Features

- 39-item mock catalog across 10 categories
- Home: hero, category tiles, new arrivals rail, editorial split, lookbook, Kosha Standard, best sellers, newsletter
- Collection page with filters (size, color, fit, price), sort, mobile filter drawer
- PDP with gallery, sticky buy column, size grid, quantity stepper, accordion, related rail
- Cart drawer, wishlist drawer, full-page search with live filter
- Live cart + wishlist badges in navbar
- Mega menu (desktop hover) and left-slide mobile menu
- Cart and wishlist persist across refreshes

## Scripts

```bash
npm install      # install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve dist/
```

## Deploy to Vercel

The repo includes `vercel.json` with SPA rewrites so deep links (`/collection/tees`, `/product/heavyweight-tee`) resolve correctly.

### Option A — GitHub + Vercel dashboard (recommended)

1. Create an empty repo on GitHub (e.g. `kosha`). Do not initialize with a README.
2. Link and push:

   ```bash
   git remote add origin https://github.com/<your-username>/kosha.git
   git push -u origin main
   ```

3. Go to https://vercel.com/new → **Import** the GitHub repo.
4. Vercel auto-detects Vite. Defaults are correct (build: `npm run build`, output: `dist`). Click **Deploy**.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel            # first-time, follow prompts
vercel --prod     # promote to production
```

## Structure

```
src/
  components/
    cart/        CartDrawer
    layout/      AnnouncementBar, Navbar, MegaMenu, MobileMenu, Footer, Layout
    product/     ProductCard, ProductGrid, FilterPanel
    search/      SearchDrawer
    ui/          Drawer, QtyStepper
    wishlist/    WishlistDrawer
  data/          products.js  (mock catalog)
  hooks/         useScrollLock
  lib/           cn, formatCurrency
  pages/         Home, Collection, PDP, About, Stores, Journal
  store/         cartStore, wishlistStore, uiStore
```
