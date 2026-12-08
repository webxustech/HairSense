import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { LenisProvider } from './components/layout/LenisProvider';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary pages for lean initial bundle (ARCHITECTURE.md §3.2)
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const StylistsPage = lazy(() => import('./pages/StylistsPage'));
const StylistDetailPage = lazy(() => import('./pages/StylistDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <LenisProvider>
            <Routes>
              <Route element={<RootLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/stylists" element={<StylistsPage />} />
                <Route path="/stylists/:slug" element={<StylistDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </LenisProvider>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
export default App;
