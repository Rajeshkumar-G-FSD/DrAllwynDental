import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import MainLayout from './layouts/MainLayout.jsx';
import { LanguageProvider } from './hooks/useLanguage.jsx';

// Route-level code splitting
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const TreatmentsIndex = lazy(() => import('./pages/treatments/TreatmentsIndex.jsx'));
const TreatmentCategory = lazy(() => import('./pages/treatments/TreatmentCategory.jsx'));
const TreatmentDetail = lazy(() => import('./pages/treatments/TreatmentDetail.jsx'));
const ClearAligners = lazy(() => import('./pages/treatments/ClearAligners.jsx'));
const Doctors = lazy(() => import('./pages/Doctors.jsx'));
const SmileGallery = lazy(() => import('./pages/SmileGallery.jsx'));
const Reviews = lazy(() => import('./pages/Reviews.jsx'));
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex.jsx'));
const BlogPost = lazy(() => import('./pages/blog/BlogPost.jsx'));
const Appointment = lazy(() => import('./pages/Appointment.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Faqs = lazy(() => import('./pages/Faqs.jsx'));
const InfoPage = lazy(() => import('./pages/InfoPage.jsx'));
const PolicyPage = lazy(() => import('./pages/policies/PolicyPage.jsx'));
const Admin = lazy(() => import('./pages/admin/Admin.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export const INFO_PAGES = ['patient-information', 'first-visit', 'post-treatment-care', 'dental-emergency'];
export const POLICY_PAGES = ['privacy-policy', 'terms', 'medical-disclaimer', 'cookie-policy', 'accessibility', 'cancellation-policy'];

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route path="admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="treatments" element={<TreatmentsIndex />} />
            <Route path="treatments/:categoryId" element={<TreatmentCategory />} />
            <Route path="treatments/:categoryId/:slug" element={<TreatmentDetail />} />
            <Route path="clear-aligners" element={<ClearAligners />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="smile-gallery" element={<SmileGallery />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="blog" element={<BlogIndex />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="appointment" element={<Appointment />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faqs" element={<Faqs />} />
            {INFO_PAGES.map((p) => <Route key={p} path={p} element={<InfoPage pageId={p} />} />)}
            {POLICY_PAGES.map((p) => <Route key={p} path={p} element={<PolicyPage pageId={p} />} />)}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </MotionConfig>
    </LanguageProvider>
  );
}
