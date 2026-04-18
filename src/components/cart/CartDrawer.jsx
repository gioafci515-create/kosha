import { Link } from 'react-router-dom';
import Drawer from '../ui/Drawer.jsx';
import QtyStepper from '../ui/QtyStepper.jsx';
import {
  useCartStore,
  selectCartCount,
  selectCartSubtotal,
} from '../../store/cartStore.js';
import { formatCurrency } from '../../lib/formatCurrency.js';

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const count = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      title={`Bag (${count})`}
      footer={
        items.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="kosha-label text-kosha-charcoal">Subtotal</span>
              <span className="font-serif text-xl">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="text-xs text-kosha-charcoal/70">
              Shipping and taxes calculated at checkout.
            </p>
            <button
              type="button"
              className="kosha-btn-primary w-full"
              onClick={() => {
                // Demo checkout
                alert('Checkout is a demo — thanks for browsing Kosha.');
              }}
            >
              Checkout
            </button>
            <button
              type="button"
              onClick={close}
              className="kosha-link-underline block text-center text-xs text-kosha-charcoal w-full"
            >
              Continue Shopping
            </button>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <p className="kosha-label text-kosha-clay">Your bag is empty</p>
          <p className="font-serif text-2xl text-kosha-charcoal">
            Start with something quiet.
          </p>
          <Link
            to="/collection/new"
            onClick={close}
            className="kosha-btn-primary mt-2"
          >
            Shop New Arrivals
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-kosha-mist">
          {items.map((i) => (
            <li key={i.key} className="flex gap-4 px-5 py-5">
              <Link
                to={`/product/${i.slug}`}
                onClick={close}
                className="block shrink-0"
              >
                <img
                  src={i.image}
                  alt={i.name}
                  className="h-28 w-24 object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${i.slug}`}
                    onClick={close}
                    className="font-serif text-base leading-tight text-kosha-ink hover:text-kosha-clay min-w-0 flex-1"
                  >
                    {i.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(i.key)}
                    className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-kosha-charcoal/70 hover:text-kosha-ink"
                    aria-label={`Remove ${i.name}`}
                  >
                    Remove
                  </button>
                </div>
                <p className="mt-1 text-xs text-kosha-charcoal/70">
                  {i.color} · Size {i.size}
                </p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <QtyStepper
                    value={i.qty}
                    onChange={(q) => updateQty(i.key, q)}
                    size="sm"
                  />
                  <span className="text-sm">
                    {formatCurrency(i.price * i.qty)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
