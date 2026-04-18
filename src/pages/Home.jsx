import { Link } from 'react-router-dom';
import { PRODUCTS, byCategory } from '../data/products.js';
import ProductCard from '../components/product/ProductCard.jsx';

const TILES = [
  { label: 'T-Shirts', to: '/collection/tees', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=70' },
  { label: 'Shirts', to: '/collection/shirts', image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=70' },
  { label: 'Outerwear', to: '/collection/outerwear', image: 'https://images.unsplash.com/photo-1514296958064-8b08c8d01571?auto=format&fit=crop&w=900&q=70' },
  { label: 'Denim', to: '/collection/denim', image: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=900&q=70' },
];

const LOOKBOOK = [
  'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=70',
  'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&w=1200&q=70',
  'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=1200&q=70',
];

const STANDARD = [
  { label: 'Small Batches', body: 'Every run is limited. If it sells out, it rests — not reprints.' },
  { label: 'Honest Fibers', body: 'Natural materials, mill-direct sourcing, zero blended polyester.' },
  { label: 'Built to Patina', body: 'Pieces designed to earn their creases, not fight them.' },
];

export default function Home() {
  const newArrivals = byCategory('new').slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[560px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=2000&q=75"
          alt="Kosha — Autumn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kosha-ink/80 via-kosha-ink/30 to-transparent md:bg-gradient-to-r md:from-kosha-ink/60 md:via-kosha-ink/25 md:to-transparent" />
        <div className="kosha-container relative flex h-full items-end pb-16 md:items-center md:pb-0">
          <div className="max-w-xl text-kosha-bone">
            <p className="kosha-label text-kosha-bone/80 mb-4">Autumn / Winter — New</p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.02]">
              Built for the long haul.
            </h1>
            <p className="mt-6 max-w-md text-kosha-bone/80">
              Heritage menswear, cut slow from honest cloth. New pieces in heavyweight cotton, lambswool, and waxed canvas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/collection/new" className="kosha-btn-ghost">Shop New</Link>
              <Link to="/collection/outerwear" className="kosha-btn-ghost">Outerwear</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="kosha-container py-20 md:py-24">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-serif text-3xl md:text-4xl">Shop the Edit</h2>
          <Link to="/collection/new" className="kosha-link-underline kosha-label text-kosha-charcoal">
            All Categories
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
          {TILES.map((t) => (
            <li key={t.label}>
              <Link to={t.to} className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-kosha-cream">
                  <img
                    src={t.image}
                    alt={t.label}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 font-serif text-xl">{t.label}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* New Arrivals rail */}
      <section className="kosha-container pb-20 md:pb-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="kosha-label text-kosha-clay mb-3">New This Week</p>
            <h2 className="font-serif text-3xl md:text-4xl">Fresh off the loom.</h2>
          </div>
          <Link to="/collection/new" className="kosha-link-underline kosha-label text-kosha-charcoal">
            View All
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {newArrivals.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Editorial 50/50 */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-[4/5] md:aspect-auto md:min-h-[560px] overflow-hidden bg-kosha-cream">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=70"
            alt="Inside the workshop"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center bg-kosha-cream px-8 py-16 md:px-16">
          <div className="max-w-md">
            <p className="kosha-label text-kosha-clay mb-3">The Workshop</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Cut slow. Sewn close. Worn hard.
            </h2>
            <p className="mt-6 text-kosha-charcoal/80">
              Every Kosha piece starts in a single Brooklyn workshop. We cut patterns by hand, source mill-direct, and run short — the way clothing used to be made.
            </p>
            <Link to="/about" className="mt-8 inline-flex kosha-btn-primary">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Lookbook strip */}
      <section className="py-20 md:py-28">
        <div className="kosha-container mb-10 flex items-end justify-between">
          <h2 className="font-serif text-3xl md:text-4xl">Lookbook — AW</h2>
          <Link to="/journal" className="kosha-link-underline kosha-label text-kosha-charcoal">
            Read the Journal
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {LOOKBOOK.map((src, i) => (
            <li key={i} className="aspect-[3/4] overflow-hidden bg-kosha-cream">
              <img src={src} alt={`Lookbook ${i + 1}`} className="h-full w-full object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* Kosha Standard */}
      <section className="kosha-container py-20 md:py-24 border-t border-kosha-mist">
        <p className="kosha-label text-kosha-clay mb-3">The Kosha Standard</p>
        <h2 className="font-serif text-4xl md:text-5xl max-w-2xl">
          Three rules we don't bend.
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {STANDARD.map((s) => (
            <li key={s.label} className="border-t border-kosha-ink pt-6">
              <p className="kosha-label text-kosha-ink mb-4">{s.label}</p>
              <p className="font-serif text-2xl leading-snug text-kosha-charcoal">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Best Sellers rail */}
      <section className="kosha-container pb-20 md:pb-24">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-serif text-3xl md:text-4xl">Best Sellers</h2>
          <Link to="/collection/best-sellers" className="kosha-link-underline kosha-label text-kosha-charcoal">
            Shop All
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {PRODUCTS.filter((p) => (p.tags || []).includes('best-sellers')).slice(0, 4).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Newsletter */}
      <section className="bg-kosha-ink py-20 text-kosha-bone md:py-24">
        <div className="kosha-container text-center">
          <p className="kosha-label text-kosha-sand mb-3">Stay in the Loop</p>
          <h2 className="font-serif text-4xl md:text-5xl">Quiet dispatches, never often.</h2>
          <p className="mt-4 text-kosha-bone/70 max-w-md mx-auto">
            New drops, workshop notes, the occasional field guide. One email a month — no more.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thanks — you\'re on the list.');
              e.currentTarget.reset();
            }}
            className="mt-8 mx-auto flex max-w-md items-center gap-0 border-b border-kosha-bone/40"
          >
            <input
              type="email"
              required
              placeholder="you@domain.com"
              className="flex-1 bg-transparent px-2 py-3 text-sm placeholder:text-kosha-bone/40 focus:outline-none"
            />
            <button
              type="submit"
              className="kosha-label py-3 text-kosha-bone hover:text-kosha-sand transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
