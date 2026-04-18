import { Minus, Plus } from 'lucide-react';

export default function QtyStepper({ value, onChange, min = 1, max = 10, size = 'md' }) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  return (
    <div className="inline-flex items-center border border-kosha-mist">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={dec}
        className={`${dim} inline-flex items-center justify-center text-kosha-ink hover:bg-kosha-cream`}
      >
        <Minus size={14} />
      </button>
      <span className={`${dim} inline-flex items-center justify-center text-sm`}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={inc}
        className={`${dim} inline-flex items-center justify-center text-kosha-ink hover:bg-kosha-cream`}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
