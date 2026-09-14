import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import ServicesPage from './components/ServicesPage';
import WorkPage from './components/WorkPage';
import ContactPage from './components/ContactPage';
import CareersPage from './components/CareersPage';
import GalleryPage from './components/GalleryPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import NotFound404Page from './components/NotFound404Page';
import CookiePolicyPage from './components/CookiePolicyPage';
import AccessibilityStatementPage from './components/AccessibilityStatementPage';
import MaintenancePage from './components/MaintenancePage';
import Error500Page from './components/Error500Page';
import ThankYouPage from './components/ThankYouPage';

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
      aria-hidden="true"
    />
  );
}

function MainSite() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <StatsSection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  // Simple hash-based routing
  const getPageFromHash = (hash) => {
    if (!hash || hash === '#' || hash === '#/') return 'home';
    if (hash === '#/services') return 'services';
    if (hash === '#/work') return 'work';
    if (hash === '#/contact') return 'contact';
    if (hash === '#/careers') return 'careers';
    if (hash === '#/gallery') return 'gallery';
    if (hash === '#/privacy') return 'privacy';
    if (hash === '#/terms') return 'terms';
    if (hash === '#/cookies') return 'cookies';
    if (hash === '#/accessibility') return 'accessibility';
    if (hash === '#/maintenance') return 'maintenance';
    if (hash === '#/500') return '500';
    if (hash === '#/thank-you') return 'thank-you';
    
    // Ignore internal anchor links on the home page
    if (['#about', '#stats'].includes(hash)) return 'home';
    
    return '404';
  };

  const [page, setPage] = useState(getPageFromHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Expose navigate globally for footer/navbar links
  window.__navigateTo = (p) => {
    if (p === 'home') window.location.hash = '';
    else window.location.hash = `#/${p}`;
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {page === 'services' ? (
        <>
          <Navbar />
          <ServicesPage />
          <Footer />
        </>
      ) : page === 'work' ? (
        <>
          <Navbar />
          <WorkPage />
          <Footer />
        </>
      ) : page === 'contact' ? (
        <>
          <Navbar />
          <ContactPage />
          <Footer />
        </>
      ) : page === 'gallery' ? (
        <>
          <Navbar />
          <GalleryPage />
          <Footer />
        </>
      ) : page === 'careers' ? (
        <>
          <Navbar />
          <CareersPage />
          <Footer />
        </>
      ) : page === 'privacy' ? (
        <>
          <Navbar />
          <PrivacyPolicyPage />
          <Footer />
        </>
      ) : page === 'terms' ? (
        <>
          <Navbar />
          <TermsOfServicePage />
          <Footer />
        </>
      ) : page === '404' ? (
        <>
          <Navbar />
          <NotFound404Page />
          <Footer />
        </>
      ) : page === 'cookies' ? (
        <>
          <Navbar />
          <CookiePolicyPage />
          <Footer />
        </>
      ) : page === 'accessibility' ? (
        <>
          <Navbar />
          <AccessibilityStatementPage />
          <Footer />
        </>
      ) : page === 'maintenance' ? (
        <MaintenancePage />
      ) : page === '500' ? (
        <>
          <Navbar />
          <Error500Page />
          <Footer />
        </>
      ) : page === 'thank-you' ? (
        <>
          <Navbar />
          <ThankYouPage />
          <Footer />
        </>
      ) : (
        <MainSite />
      )}
    </>
  );
}
