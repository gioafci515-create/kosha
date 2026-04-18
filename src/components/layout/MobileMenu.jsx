import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MEGA_MENU } from './megaMenuData.js';
import { useUiStore } from '../../store/uiStore.js';
import { useScrollLock } from '../../hooks/useScrollLock.js';

const SIMPLE = [
  { label: 'Journal', to: '/journal' },
  { label: 'Stores', to: '/stores' },
  { label: 'About', to: '/about' },
];

export default function MobileMenu() {
  const open = useUiStore((s) => s.mobileMenuOpen);
  const close = useUiStore((s) => s.closeMobileMenu);
  useScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu overlay"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-kosha-ink/40 lg:hidden"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-sm flex-col bg-kosha-bone lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-kosha-mist px-6 py-4">
              <span className="font-serif text-lg tracking-[0.3em] text-kosha-ink">
                KOSHA
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="text-kosha-ink"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-8">
              {Object.values(MEGA_MENU).map((section) => (
                <div key={section.label} className="mb-10">
                  <p className="kosha-label text-kosha-clay mb-4">
                    {section.label}
                  </p>
                  <ul className="space-y-3">
                    {section.columns.flatMap((c) => c.links).map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          onClick={close}
                          className="font-serif text-2xl text-kosha-ink"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <ul className="space-y-3 border-t border-kosha-mist pt-6">
                {SIMPLE.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={close}
                      className="kosha-label text-kosha-charcoal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
