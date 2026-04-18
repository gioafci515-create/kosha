import { Link } from 'react-router-dom';
import Drawer from '../ui/Drawer.jsx';
import { useWishlistStore } from '../../store/wishlistStore.js';
import { useCartStore } from '../../store/cartStore.js';
import { findBySlug } from '../../data/products.js';
import { formatCurrency } from '../../lib/formatCurrency.js';

export default function WishlistDrawer() {
  const isOpen = useWishlistStore((s) => s.isOpen);
  const close = useWishlistStore((s) => s.close);
  const slugs = useWishlistStore((s) => s.slugs);
  const remove = useWishlistStore((s) => s.remove);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.open);

  const products = slugs.map(findBySlug).filter(Boolean);

  const handleQuickAdd = (p) => {
    addItem({
      slug: p.slug,
      name: p.name,
      price: p.salePrice || p.price,
      image: p.colors[0].images[0],
      color: p.colors[0].name,
      size: p.sizes[Math.floor(p.sizes.length / 2)],
      qty: 1,
    });
    remove(p.slug);
    close();
    openCart();
  };

  return (
    <Drawer open={isOpen} onClose={close} title={`Wishlist (${slugs.length})`}>
      {products.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <p className="kosha-label text-kosha-clay">No saved pieces yet</p>
          <p className="font-serif text-2xl text-kosha-charcoal">
            Tap the heart on anything you'd like to revisit.
          </p>
          <Link to="/collection/new" onClick={close} className="kosha-btn-primary mt-2">
            Browse New Arrivals
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-kosha-mist">
          {products.map((p) => (
            <li key={p.slug} className="flex gap-4 px-5 py-5">
              <Link to={`/product/${p.slug}`} onClick={close} className="shrink-0">
                <img
                  src={p.colors[0].images[0]}
                  alt={p.name}
                  className="h-28 w-24 object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${p.slug}`}
                    onClick={close}
                    className="font-serif text-lg leading-tight text-kosha-ink hover:text-kosha-clay"
                  >
                    {p.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(p.slug)}
                    className="kosha-label text-kosha-charcoal/70 hover:text-kosha-ink"
                  >
                    Remove
                  </button>
                </div>
                <p className="mt-1 text-xs text-kosha-charcoal/70">
                  {formatCurrency(p.salePrice || p.price)}
                </p>
                <div className="mt-auto flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(p)}
                    className="kosha-btn-primary text-xs px-4 py-2"
                  >
                    Move to Bag
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
