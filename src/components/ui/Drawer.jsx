import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useScrollLock } from '../../hooks/useScrollLock.js';

export default function Drawer({
  open,
  onClose,
  side = 'right',
  title,
  widthClass = 'max-w-md',
  children,
  footer,
}) {
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const fromLeft = side === 'left';
  const sideClass = fromLeft ? 'left-0' : 'right-0';
  const initialX = fromLeft ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-kosha-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`absolute top-0 bottom-0 ${sideClass} flex w-[92%] ${widthClass} flex-col bg-kosha-bone shadow-sm`}
            initial={{ x: initialX }}
            animate={{ x: 0 }}
            exit={{ x: initialX }}
            transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-kosha-mist px-5 py-4">
              <p className="kosha-label text-kosha-charcoal">{title}</p>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="text-kosha-ink hover:text-kosha-clay"
              >
                <X size={18} />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer && (
              <div className="border-t border-kosha-mist px-5 py-5">
                {footer}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
