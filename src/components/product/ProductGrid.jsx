import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="border border-kosha-mist px-8 py-20 text-center">
        <p className="kosha-label text-kosha-clay mb-3">No matches</p>
        <p className="font-serif text-2xl text-kosha-charcoal">
          Try loosening a filter, or browse new arrivals.
        </p>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
