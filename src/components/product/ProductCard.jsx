import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatCurrency } from '../../lib/formatCurrency.js';
import { useWishlistStore } from '../../store/wishlistStore.js';
import { cn } from '../../lib/cn.js';

export default function ProductCard({ product }) {
  const [colorIdx, setColorIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const has = useWishlistStore((s) => s.slugs.includes(product.slug));
  const toggleWish = useWishlistStore((s) => s.toggleItem);

  const color = product.colors[colorIdx];
  const secondary = color.images[1] || color.images[0];
  const primary = color.images[0];
  const onSale = Boolean(product.salePrice);

  return (
    <article
      className="group relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link
        to={`/product/${product.slug}`}
        className="block overflow-hidden bg-kosha-cream"
      >
        <div className="relative aspect-[3/4]">
          <img
            src={primary}
            alt={product.name}
            loading="lazy"
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              hover ? 'opacity-0' : 'opacity-100',
            )}
          />
          <img
            src={secondary}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              hover ? 'opacity-100' : 'opacity-0',
            )}
          />
          {product.badges?.length ? (
            <span className="absolute left-3 top-3 kosha-label bg-kosha-bone/90 px-2 py-1 text-[10px]">
              {product.badges[0]}
            </span>
          ) : null}
        </div>
      </Link>

      <button
        type="button"
        aria-label={has ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        onClick={() => toggleWish(product.slug)}
        className={cn(
          'absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-kosha-bone/90 transition-colors',
          has ? 'text-kosha-rust' : 'text-kosha-ink hover:text-kosha-rust',
        )}
      >
        <Heart size={16} fill={has ? 'currentColor' : 'none'} />
      </button>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-lg leading-tight text-kosha-ink hover:text-kosha-clay"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-kosha-charcoal/70">{color.name}</p>
        </div>
        <div className="text-right text-sm">
          {onSale ? (
            <>
              <span className="text-kosha-rust">{formatCurrency(product.salePrice)}</span>
              <span className="ml-2 text-kosha-charcoal/50 line-through">
                {formatCurrency(product.price)}
              </span>
            </>
          ) : (
            <span>{formatCurrency(product.price)}</span>
          )}
        </div>
      </div>

      {product.colors.length > 1 && (
        <ul className="mt-3 flex items-center gap-2">
          {product.colors.map((c, i) => (
            <li key={c.name}>
              <button
                type="button"
                aria-label={c.name}
                onMouseEnter={() => setColorIdx(i)}
                onClick={() => setColorIdx(i)}
                className={cn(
                  'h-4 w-4 rounded-full border border-kosha-mist transition-transform',
                  i === colorIdx ? 'ring-1 ring-kosha-ink ring-offset-2 ring-offset-kosha-bone' : '',
                )}
                style={{ backgroundColor: c.hex }}
              />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
