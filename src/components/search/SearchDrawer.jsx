import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUiStore } from '../../store/uiStore.js';
import { PRODUCTS, CATEGORIES } from '../../data/products.js';
import { formatCurrency } from '../../lib/formatCurrency.js';
import { useScrollLock } from '../../hooks/useScrollLock.js';

const SUGGESTIONS = [
  'Heavyweight Tee',
  'Oxford Shirt',
  'Selvedge Denim',
  'Waxed Field Jacket',
  'Lambswool Crewneck',
];

export default function SearchDrawer() {
  const open = useUiStore((s) => s.searchOpen);
  const close = useUiStore((s) => s.closeSearch);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }).slice(0, 8);
  }, [query]);

  const categoryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter((c) => c.label.toLowerCase().includes(q)).slice(0, 4);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-kosha-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="absolute inset-x-0 top-0 bg-kosha-bone"
          >
            <div className="kosha-container flex items-center gap-4 border-b border-kosha-mist py-5">
              <SearchIcon size={20} className="text-kosha-charcoal" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees, denim, outerwear…"
                className="flex-1 bg-transparent font-serif text-2xl md:text-3xl outline-none placeholder:text-kosha-charcoal/40"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={close}
                className="text-kosha-ink hover:text-kosha-clay"
              >
                <X size={22} />
              </button>
            </div>

            <div className="kosha-container grid gap-10 py-10 md:grid-cols-12 max-h-[70vh] overflow-y-auto">
              <div className="md:col-span-4">
                <p className="kosha-label text-kosha-clay mb-4">
                  {query ? 'Categories' : 'Popular'}
                </p>
                <ul className="space-y-3">
                  {(query ? categoryMatches : SUGGESTIONS.map((s) => ({ label: s, slug: null }))).map((item, idx) => (
                    <li key={idx}>
                      {item.slug ? (
                        <Link
                          to={`/collection/${item.slug}`}
                          onClick={close}
                          className="kosha-link-underline font-serif text-xl text-kosha-ink"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQuery(item.label)}
                          className="kosha-link-underline font-serif text-xl text-kosha-ink text-left"
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                  {query && categoryMatches.length === 0 && (
                    <li className="text-sm text-kosha-charcoal/60">No categories match.</li>
                  )}
                </ul>
              </div>

              <div className="md:col-span-8">
                <p className="kosha-label text-kosha-clay mb-4">
                  {query ? `Results (${results.length})` : 'Featured'}
                </p>
                {query && results.length === 0 ? (
                  <p className="font-serif text-xl text-kosha-charcoal/70">
                    Nothing matches "{query}". Try "tee" or "denim".
                  </p>
                ) : (
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
                    {(query ? results : PRODUCTS.slice(0, 6)).map((p) => (
                      <li key={p.slug}>
                        <Link
                          to={`/product/${p.slug}`}
                          onClick={close}
                          className="group block"
                        >
                          <div className="aspect-[3/4] overflow-hidden bg-kosha-cream">
                            <img
                              src={p.colors[0].images[0]}
                              alt={p.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <p className="mt-3 font-serif text-base text-kosha-ink">
                            {p.name}
                          </p>
                          <p className="text-xs text-kosha-charcoal/70">
                            {formatCurrency(p.salePrice || p.price)}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
