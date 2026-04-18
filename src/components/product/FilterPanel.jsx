import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn.js';

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-kosha-mist py-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="kosha-label text-kosha-charcoal">{title}</span>
        <ChevronDown
          size={16}
          className={cn('transition-transform duration-300', open ? '' : '-rotate-90')}
        />
      </button>
      {open && <div className="mt-4 space-y-2">{children}</div>}
    </div>
  );
}

export default function FilterPanel({
  filters,
  setFilters,
  sizes,
  colors,
  fits,
  priceMax,
}) {
  const toggleSet = (key, value) => {
    setFilters((prev) => {
      const current = new Set(prev[key]);
      if (current.has(value)) current.delete(value);
      else current.add(value);
      return { ...prev, [key]: Array.from(current) };
    });
  };

  const reset = () =>
    setFilters({ sizes: [], colors: [], fits: [], price: priceMax });

  return (
    <div>
      <div className="flex items-center justify-between border-b border-kosha-mist pb-4">
        <p className="kosha-label text-kosha-charcoal">Filters</p>
        <button
          type="button"
          onClick={reset}
          className="kosha-label text-kosha-charcoal/70 hover:text-kosha-ink"
        >
          Clear
        </button>
      </div>

      <Section title="Size">
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((s) => {
            const active = filters.sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleSet('sizes', s)}
                className={cn(
                  'border px-2 py-2 text-xs transition-colors',
                  active
                    ? 'border-kosha-ink bg-kosha-ink text-kosha-bone'
                    : 'border-kosha-mist text-kosha-charcoal hover:border-kosha-ink',
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Color">
        <ul className="space-y-2">
          {colors.map((c) => {
            const active = filters.colors.includes(c.name);
            return (
              <li key={c.name}>
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleSet('colors', c.name)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 rounded-full border border-kosha-mist',
                      active ? 'ring-1 ring-kosha-ink ring-offset-2 ring-offset-kosha-bone' : '',
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className={active ? 'text-kosha-ink' : 'text-kosha-charcoal/80'}>
                    {c.name}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Fit" defaultOpen={false}>
        <ul className="space-y-2">
          {fits.map((f) => {
            const active = filters.fits.includes(f);
            return (
              <li key={f}>
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleSet('fits', f)}
                    className="h-4 w-4 accent-kosha-ink"
                  />
                  <span className={active ? 'text-kosha-ink' : 'text-kosha-charcoal/80'}>{f}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Price" defaultOpen={false}>
        <div>
          <input
            type="range"
            min={0}
            max={priceMax}
            step={10}
            value={filters.price}
            onChange={(e) =>
              setFilters((p) => ({ ...p, price: Number(e.target.value) }))
            }
            className="w-full accent-kosha-ink"
          />
          <div className="mt-2 flex items-center justify-between text-xs text-kosha-charcoal/70">
            <span>$0</span>
            <span>Up to ${filters.price}</span>
          </div>
        </div>
      </Section>
    </div>
  );
}
