import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MEGA_MENU } from './megaMenuData.js';
import { useUiStore } from '../../store/uiStore.js';
import { useScrollLock } from '../../hooks/useScrollLock.js';

export default function MobileMenu() {
  const open = useUiStore((s) => s.mobileMenuOpen);
  const close = useUiStore((s) => s.closeMobileMenu);
  const location = useLocation();
  useScrollLock(open);

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu-root"
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <motion.div
            key="mobile-menu-overlay"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-kosha-ink/50"
            aria-hidden="true"
          />
          <motion.aside
            key="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
            className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-kosha-bone shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-kosha-mist px-6 py-4">
              <Link
                to="/"
                onClick={close}
                className="font-serif text-lg tracking-[0.3em] text-kosha-ink"
              >
                KOSHA
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="text-kosha-ink hover:text-kosha-clay"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-8">
              {Object.entries(MEGA_MENU).map(([key, section]) => (
                <div key={key} className="mb-10">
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

              <div className="border-t border-kosha-mist pt-6">
                <p className="kosha-label text-kosha-clay mb-4">More</p>
                <ul className="space-y-3">
                  <li>
                    <Link
                      to="/journal"
                      onClick={close}
                      className="kosha-label text-kosha-charcoal"
                    >
                      Journal
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/stores"
                      onClick={close}
                      className="kosha-label text-kosha-charcoal"
                    >
                      Stores
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
