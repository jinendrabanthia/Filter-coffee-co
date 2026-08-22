import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WorkSection from './components/WorkSection';
import StatsSection from './components/StatsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import CareersPage from './components/CareersPage';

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
        <ServicesSection />
        <WorkSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  // Simple hash-based routing — /careers or main site
  const [page, setPage] = useState(window.location.hash === '#/careers' ? 'careers' : 'home');

  useEffect(() => {
    const handleHashChange = () => {
      setPage(window.location.hash === '#/careers' ? 'careers' : 'home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Expose navigate globally for footer/navbar career links
  window.__navigateTo = (p) => {
    window.location.hash = p === 'careers' ? '#/careers' : '';
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {page === 'careers' ? (
        <>
          <Navbar />
          <CareersPage />
          <Footer />
        </>
      ) : (
        <MainSite />
      )}
    </>
  );
}
