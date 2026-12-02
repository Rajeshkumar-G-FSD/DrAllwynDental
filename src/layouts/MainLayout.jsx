import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import TopBar from '../components/layout/TopBar.jsx';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingActions from '../components/layout/FloatingActions.jsx';
import MobileBottomNav from '../components/layout/MobileBottomNav.jsx';
import BookingModal from '../components/layout/BookingModal.jsx';
import CookieBanner from '../components/layout/CookieBanner.jsx';
import PreviewBanner from '../components/layout/PreviewBanner.jsx';
import Seo from '../components/seo/Seo.jsx';
import { pageTransition } from '../animations/variants.js';
import { trackPageView } from '../services/analytics.js';
import { dentistSchema } from '../utils/seo.js';

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-ice border-t-electric" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname, hash]);

  return (
    <>
      {/* Site-wide Dentist/LocalBusiness structured data */}
      <Seo jsonLd={dentistSchema()} />
      <PreviewBanner />
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        <Suspense fallback={<PageFallback />}>
          <motion.div key={pathname} initial={pageTransition.initial} animate={pageTransition.animate}>
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
      <MobileBottomNav />
      <CookieBanner />
      <BookingModal />
    </>
  );
}
