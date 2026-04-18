import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MEGA_MENU } from './megaMenuData.js';

export default function MegaMenu({ activeKey, onClose }) {
  const data = activeKey ? MEGA_MENU[activeKey] : null;
  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="absolute left-0 right-0 top-full z-40 border-t border-kosha-mist bg-kosha-bone"
      onMouseLeave={onClose}
    >
      <div className="kosha-container grid grid-cols-12 gap-10 py-12">
        <div className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-4">
          {data.columns.map((col) => (
            <div key={col.heading}>
              <p className="kosha-label text-kosha-clay mb-5">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={onClose}
                      className="kosha-link-underline text-sm text-kosha-charcoal hover:text-kosha-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          to={data.feature.to}
          onClick={onClose}
          className="col-span-4 group block"
        >
          <div className="overflow-hidden bg-kosha-mist">
            <img
              src={data.feature.image}
              alt={data.feature.caption}
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <p className="kosha-label text-kosha-clay mt-4">Featured</p>
          <p className="mt-1 font-serif text-xl text-kosha-ink">
            {data.feature.caption}
          </p>
        </Link>
      </div>
    </motion.div>
  );
}
