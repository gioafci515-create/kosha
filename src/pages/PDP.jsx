import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, ChevronDown, Check } from 'lucide-react';
import { findBySlug, PRODUCTS } from '../data/products.js';
import { formatCurrency } from '../lib/formatCurrency.js';
import { useCartStore } from '../store/cartStore.js';
import { useWishlistStore } from '../store/wishlistStore.js';
import QtyStepper from '../components/ui/QtyStepper.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import { cn } from '../lib/cn.js';

const ACCORDION = [
  {
    key: 'description',
    title: 'Description',
    render: (p) => <p>{p.description}</p>,
  },
  {
    key: 'fit',
    title: 'Fit & Sizing',
    render: (p) => (
      <div className="space-y-2">
        <p>{p.fit} fit. Model is 6'1", wearing size M.</p>
        <p className="text-kosha-charcoal/70">
          Sizes run true. If between, size up for a relaxed drape.
        </p>
      </div>
    ),
  },
  {
    key: 'fabric',
    title: 'Fabric & Care',
    render: (p) => (
      <div className="space-y-2">
        <p>{p.fabric}.</p>
        <p className="text-kosha-charcoal/70">
          Machine wash cold. Tumble dry low. Iron inside out.
        </p>
      </div>
    ),
  },
  {
    key: 'shipping',
    title: 'Shipping & Returns',
    render: () => (
      <div className="space-y-2">
        <p>Complimentary shipping on orders over $150.</p>
        <p className="text-kosha-charcoal/70">
          Free 30-day returns. We pay the postage both ways.
        </p>
      </div>
    ),
  },
];

function Accordion({ product }) {
  const [open, setOpen] = useState('description');
  return (
    <div className="border-t border-kosha-mist">
      {ACCORDION.map((row) => {
        const isOpen = open === row.key;
        return (
          <div key={row.key} className="border-b border-kosha-mist">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : row.key)}
              className="flex w-full items-center justify-between py-5 text-left"
            >
              <span className="kosha-label text-kosha-charcoal">{row.title}</span>
              <ChevronDown
                size={16}
                className={cn('transition-transform duration-300', isOpen ? 'rotate-180' : '')}
              />
            </button>
            {isOpen && (
              <div className="pb-6 text-sm text-kosha-ink/90">{row.render(product)}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function PDP() {
  const { slug } = useParams();
  const product = findBySlug(slug);

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.open);
  const wishHas = useWishlistStore((s) => (product ? s.slugs.includes(product.slug) : false));
  const toggleWish = useWishlistStore((s) => s.toggleItem);

  const related = useMemo(
    () =>
      product
        ? PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4).concat(
            PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category).slice(0, 4),
          ).slice(0, 4)
        : [],
    [product],
  );

  if (!product) {
    return (
      <section className="kosha-container kosha-section text-center">
        <p className="kosha-label text-kosha-clay mb-4">Not found</p>
        <h1 className="font-serif text-5xl">We couldn't find that piece.</h1>
        <Link to="/collection/new" className="kosha-btn-primary mt-8 inline-flex">
          Browse New Arrivals
        </Link>
      </section>
    );
  }

  const color = product.colors[colorIdx];
  const images = color.images.concat(color.images).slice(0, 3);
  const price = product.salePrice || product.price;

  const handleAdd = () => {
    if (!size) return;
    addItem({
      slug: product.slug,
      name: product.name,
      price,
      image: color.images[0],
      color: color.name,
      size,
      qty,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
    openCart();
  };

  return (
    <section className="kosha-container py-10 md:py-14">
      <nav className="kosha-label text-kosha-charcoal/70 flex items-center gap-2">
        <Link to="/" className="hover:text-kosha-ink">Home</Link>
        <span>/</span>
        <Link to={`/collection/${product.category}`} className="hover:text-kosha-ink capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-kosha-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3">
          {images.map((src, i) => (
            <div key={i} className="aspect-[4/5] overflow-hidden bg-kosha-cream">
              <img
                src={src}
                alt={`${product.name} ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            {product.badges?.length ? (
              <p className="kosha-label text-kosha-clay mb-3">{product.badges[0]}</p>
            ) : (
              <p className="kosha-label text-kosha-charcoal/70 mb-3">
                {product.fit} Fit
              </p>
            )}
            <h1 className="font-serif text-4xl md:text-5xl leading-tight">{product.name}</h1>
            <p className="mt-3 text-lg">
              {product.salePrice ? (
                <>
                  <span className="text-kosha-rust">{formatCurrency(product.salePrice)}</span>
                  <span className="ml-3 text-kosha-charcoal/50 line-through">
                    {formatCurrency(product.price)}
                  </span>
                </>
              ) : (
                formatCurrency(product.price)
              )}
            </p>
            <p className="mt-6 max-w-md text-sm text-kosha-charcoal/80">
              {product.description}
            </p>

            <div className="mt-8">
              <p className="kosha-label text-kosha-charcoal mb-3">
                Color — <span className="text-kosha-ink normal-case tracking-normal">{color.name}</span>
              </p>
              <ul className="flex items-center gap-3">
                {product.colors.map((c, i) => (
                  <li key={c.name}>
                    <button
                      type="button"
                      aria-label={c.name}
                      onClick={() => setColorIdx(i)}
                      className={cn(
                        'h-8 w-8 rounded-full border border-kosha-mist transition-transform',
                        i === colorIdx ? 'ring-1 ring-kosha-ink ring-offset-2 ring-offset-kosha-bone' : '',
                      )}
                      style={{ backgroundColor: c.hex }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <p className="kosha-label text-kosha-charcoal">Size</p>
                <button type="button" className="kosha-label text-kosha-charcoal/70 hover:text-kosha-ink underline">
                  Size Guide
                </button>
              </div>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {product.sizes.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => setSize(s)}
                      className={cn(
                        'w-full border py-3 text-sm transition-colors',
                        size === s
                          ? 'border-kosha-ink bg-kosha-ink text-kosha-bone'
                          : 'border-kosha-mist text-kosha-charcoal hover:border-kosha-ink',
                      )}
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
              {!size && (
                <p className="mt-2 text-xs text-kosha-charcoal/60">Select a size to continue.</p>
              )}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <QtyStepper value={qty} onChange={setQty} />
              <button
                type="button"
                onClick={handleAdd}
                disabled={!size}
                className={cn(
                  'kosha-btn-primary flex-1 inline-flex items-center justify-center gap-2',
                  !size && 'cursor-not-allowed opacity-40 hover:bg-kosha-ink',
                )}
              >
                {justAdded ? (
                  <>
                    <Check size={16} /> Added
                  </>
                ) : (
                  'Add to Bag'
                )}
              </button>
              <button
                type="button"
                onClick={() => toggleWish(product.slug)}
                aria-label={wishHas ? 'Remove from wishlist' : 'Save to wishlist'}
                className={cn(
                  'flex h-12 w-12 items-center justify-center border border-kosha-mist transition-colors',
                  wishHas ? 'text-kosha-rust' : 'text-kosha-ink hover:text-kosha-rust',
                )}
              >
                <Heart size={18} fill={wishHas ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="mt-10">
              <Accordion product={product} />
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-24 border-t border-kosha-mist pt-14">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl md:text-4xl">You may also like</h2>
          <Link
            to={`/collection/${product.category}`}
            className="kosha-link-underline kosha-label text-kosha-charcoal capitalize"
          >
            Shop {product.category}
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {related.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
