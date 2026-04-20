import { Analytics } from '@vercel/analytics/react';
import AnnouncementBar from './AnnouncementBar.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import MobileMenu from './MobileMenu.jsx';
import CartDrawer from '../cart/CartDrawer.jsx';
import SearchDrawer from '../search/SearchDrawer.jsx';
import WishlistDrawer from '../wishlist/WishlistDrawer.jsx';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-kosha-bone">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileMenu />
      <CartDrawer />
      <SearchDrawer />
      <WishlistDrawer />
      <Analytics />
    </div>
  );
}
