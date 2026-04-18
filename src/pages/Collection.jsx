import { useMemo, useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  byCategory,
  allColors,
  allSizes,
  allFits,
} from '../data/products.js';
import ProductGrid from '../components/product/ProductGrid.jsx';
import FilterPanel from '../components/product/FilterPanel.jsx';
import Drawer from '../components/ui/Drawer.jsx';
import { useUiStore } from '../store/uiStore.js';

const SORTS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'name', label: 'Name A–Z' },
];

const PRICE_MAX = Math.max(...PRODUCTS.map((p) => p.price));

export default function Collection() {
  const { category } = useParams();
  const meta = CATEGORIES.find((c) => c.slug === category) || {
    slug: category,
    label: category ? category.replace(/-/g, ' ') : 'All',
  };

  const base = useMemo(() => byCategory(category), [category]);

  const [filters, setFilters] = useState({
    sizes: [],
    colors: [],
    fits: [],
    price: PRICE_MAX,
  });
  const [sort, setSort] = useState('featured');
  const [sortOpen, setSortOpen] = useState(false);
  const filterDrawerOpen = useUiStore((s) => s.filterDrawerOpen);
  const openFilters = useUiStore((s) => s.openFilters);
  const closeFilters = useUiStore((s) => s.closeFilters);

  useEffect(() => {
    setFilters({ sizes: [], colors: [], fits: [], price: PRICE_MAX });
  }, [category]);

  const filtered = useMemo(() => {
    let out = base.filter((p) => {
      const priceOk = (p.salePrice || p.price) <= filters.price;
      const sizeOk =
        filters.sizes.length === 0 ||
        filters.sizes.some((s) => p.sizes.includes(s));
      const colorOk =
        filters.colors.length === 0 ||
        filters.colors.some((c) => p.colors.some((pc) => pc.name === c));
      const fitOk = filters.fits.length === 0 || filters.fits.includes(p.fit);
      return priceOk && sizeOk && colorOk && fitOk;
    });
    if (sort === 'price-asc')
      out = [...out].sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    else if (sort === 'price-desc')
      out = [...out].sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    else if (sort === 'name')
      out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [base, filters, sort]);

  return (
    <section className="kosha-container py-10 md:py-14">
      <nav className="kosha-label text-kosha-charcoal/70 flex items-center gap-2">
        <Link to="/" className="hover:text-kosha-ink">Home</Link>
        <span>/</span>
        <span className="text-kosha-ink">{meta.label}</span>
      </nav>

      <header className="mt-6 flex flex-col gap-5 border-b border-kosha-mist pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl capitalize">{meta.label}</h1>
          <p className="mt-2 text-sm text-kosha-charcoal/70">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openFilters}
            className="lg:hidden inline-flex items-center gap-2 border border-kosha-mist px-4 py-2 text-xs uppercase tracking-label"
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((v) => !v)}
              className="inline-flex items-center gap-2 border border-kosha-mist px-4 py-2 text-xs uppercase tracking-label"
            >
              Sort: {SORTS.find((s) => s.key === sort).label}
              <ChevronDown size={14} />
            </button>
            {sortOpen && (
              <ul
                role="listbox"
                className="absolute right-0 top-full z-10 mt-2 w-56 border border-kosha-mist bg-kosha-bone shadow-sm"
              >
                {SORTS.map((s) => (
                  <li key={s.key}>
                    <button
                      type="button"
                      onClick={() => { setSort(s.key); setSortOpen(false); }}
                      className={`block w-full px-4 py-3 text-left text-sm hover:bg-kosha-cream ${
                        sort === s.key ? 'text-kosha-ink' : 'text-kosha-charcoal/80'
                      }`}
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            sizes={allSizes()}
            colors={allColors()}
            fits={allFits()}
            priceMax={PRICE_MAX}
          />
        </aside>

        <div className="lg:col-span-9">
          <ProductGrid products={filtered} />
        </div>
      </div>

      <Drawer
        open={filterDrawerOpen}
        onClose={closeFilters}
        side="left"
        title="Filters"
        footer={
          <button
            type="button"
            onClick={closeFilters}
            className="kosha-btn-primary w-full"
          >
            Show {filtered.length} pieces
          </button>
        }
      >
        <div className="px-5 py-5">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            sizes={allSizes()}
            colors={allColors()}
            fits={allFits()}
            priceMax={PRICE_MAX}
          />
        </div>
      </Drawer>
    </section>
  );
}
