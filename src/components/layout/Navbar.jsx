import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import MegaMenu from './MegaMenu.jsx';
import MobileMenu from './MobileMenu.jsx';
import { MEGA_MENU } from './megaMenuData.js';
import { useUiStore } from '../../store/uiStore.js';
import { useCartStore, selectCartCount } from '../../store/cartStore.js';
import { useWishlistStore } from '../../store/wishlistStore.js';

const PRIMARY = [
  { key: 'men', label: 'Men', to: '/collection/tees' },
  { key: 'journal', label: 'Journal', to: '/journal' },
  { key: 'stores', label: 'Stores', to: '/stores' },
  { key: 'about', label: 'About', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const megaMenu = useUiStore((s) => s.megaMenu);
  const openMegaMenu = useUiStore((s) => s.openMegaMenu);
  const closeMegaMenu = useUiStore((s) => s.closeMegaMenu);
  const toggleMobileMenu = useUiStore((s) => s.toggleMobileMenu);
  const openSearch = useUiStore((s) => s.openSearch);
  const openCart = useCartStore((s) => s.open);
  const cartCount = useCartStore(selectCartCount);
  const openWishlist = useWishlistStore((s) => s.open);
  const wishlistCount = useWishlistStore((s) => s.slugs.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls = ({ isActive }) =>
    `kosha-label transition-colors duration-300 ${
      isActive ? 'text-kosha-ink' : 'text-kosha-charcoal/70 hover:text-kosha-ink'
    }`;

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? 'bg-kosha-bone/90 border-b border-kosha-mist'
          : 'bg-kosha-bone/60'
      }`}
      onMouseLeave={closeMegaMenu}
    >
      <div className="kosha-container relative grid h-16 grid-cols-3 items-center">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Open menu"
            onClick={toggleMobileMenu}
            className="lg:hidden text-kosha-ink"
          >
            <Menu size={20} />
          </button>
          <nav className="hidden lg:flex items-center gap-8">
            {PRIMARY.map((item) => {
              const hasMega = Boolean(MEGA_MENU[item.key]);
              return (
                <div
                  key={item.key}
                  onMouseEnter={() =>
                    hasMega ? openMegaMenu(item.key) : closeMegaMenu()
                  }
                >
                  <NavLink to={item.to} className={linkCls}>
                    {item.label}
                  </NavLink>
                </div>
              );
            })}
          </nav>
        </div>

        <Link
          to="/"
          onMouseEnter={closeMegaMenu}
          className="text-center font-serif text-xl tracking-[0.4em] text-kosha-ink"
        >
          KOSHA
        </Link>

        <div className="flex items-center justify-end gap-5 text-kosha-ink">
          <button
            type="button"
            aria-label="Search"
            onClick={openSearch}
            className="hover:text-kosha-clay transition-colors"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            aria-label="Account"
            onClick={() => alert('Account sign-in is a demo.')}
            className="hidden sm:inline-flex hover:text-kosha-clay transition-colors"
          >
            <User size={18} />
          </button>
          <button
            type="button"
            aria-label={`Wishlist (${wishlistCount})`}
            onClick={openWishlist}
            className="relative inline-flex hover:text-kosha-clay transition-colors"
          >
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-kosha-rust px-1 text-[10px] font-medium text-kosha-bone">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            type="button"
            aria-label={`Bag (${cartCount})`}
            onClick={openCart}
            className="relative hover:text-kosha-clay transition-colors"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-kosha-ink px-1 text-[10px] font-medium text-kosha-bone">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {megaMenu && (
          <MegaMenu activeKey={megaMenu} onClose={closeMegaMenu} />
        )}
      </AnimatePresence>

      <MobileMenu />
    </header>
  );
}
