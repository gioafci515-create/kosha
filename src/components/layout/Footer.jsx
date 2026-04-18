import { Link } from 'react-router-dom';

const COLUMNS = [
  {
    heading: 'Shop',
    links: [
      { label: 'New Arrivals', to: '/collection/new' },
      { label: 'Tees', to: '/collection/tees' },
      { label: 'Shirts', to: '/collection/shirts' },
      { label: 'Denim', to: '/collection/denim' },
      { label: 'Outerwear', to: '/collection/outerwear' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Journal', to: '/journal' },
      { label: 'Stores', to: '/stores' },
      { label: 'Sustainability', to: '/about#sustainability' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Contact', to: '/about#contact' },
      { label: 'Shipping', to: '/about#shipping' },
      { label: 'Returns', to: '/about#returns' },
      { label: 'Size Guide', to: '/about#size-guide' },
    ],
  },
  {
    heading: 'Follow',
    links: [
      { label: 'Instagram', to: '#' },
      { label: 'Pinterest', to: '#' },
      { label: 'YouTube', to: '#' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-kosha-ink text-kosha-bone">
      <div className="kosha-container py-16 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="font-serif text-2xl tracking-[0.4em] text-kosha-bone"
            >
              KOSHA
            </Link>
            <p className="mt-5 max-w-xs text-sm text-kosha-bone/60">
              Quiet, considered menswear. Built to be worn for a decade.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="kosha-label text-kosha-sand mb-5">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-kosha-bone/70 hover:text-kosha-bone transition-colors duration-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-kosha-bone/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-kosha-bone/50">
            &copy; {year} Kosha Supply Co. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-kosha-bone/50">
            <Link to="#" className="hover:text-kosha-bone">Privacy</Link>
            <Link to="#" className="hover:text-kosha-bone">Terms</Link>
            <Link to="#" className="hover:text-kosha-bone">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
