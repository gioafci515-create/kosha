import { Routes, Route } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';
import PDP from './pages/PDP.jsx';
import About from './pages/About.jsx';
import Stores from './pages/Stores.jsx';
import Journal from './pages/Journal.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection/:category" element={<Collection />} />
        <Route path="/product/:slug" element={<PDP />} />
        <Route path="/about" element={<About />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/journal" element={<Journal />} />
        <Route
          path="*"
          element={
            <section className="kosha-container kosha-section">
              <p className="kosha-label text-kosha-clay mb-4">404</p>
              <h1 className="font-serif text-5xl">Page not found.</h1>
            </section>
          }
        />
      </Routes>
      <SpeedInsights />
    </Layout>
  );
}
