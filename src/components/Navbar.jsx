import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#/services', external: true },
  { label: 'Gallery', href: '#/gallery', external: true },
  { label: 'Work', href: '#/work', external: true },
  { label: 'Careers', href: '#/careers', external: true },
  { label: 'Contact', href: '#/contact', external: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Custom smooth scroll function for slower, controlled scrolling
  const smoothScrollTo = (targetSelector) => {
    const el = document.querySelector(targetSelector);
    if (!el) return;
    
    const targetPosition = el.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 2500; // 2.5 seconds - nice and slow
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // easeInOutQuart easing function
      const ease = progress < 0.5 
        ? 8 * progress * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 4) / 2;
        
      window.scrollTo(0, startPosition + distance * ease);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  };


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    // Route-based pages
    if (href === '#/careers') { window.__navigateTo?.('careers'); return; }
    if (href === '#/gallery') { window.__navigateTo?.('gallery'); return; }
    if (href === '#/services') { window.__navigateTo?.('services'); return; }
    if (href === '#/work') { window.__navigateTo?.('work'); return; }
    if (href === '#/contact') { window.__navigateTo?.('contact'); return; }
    // Scroll-to sections (About) — navigate home first if needed, then scroll
    if (href === '#about') {
      const el = document.querySelector('#about');
      if (el) {
        // Already on home page, just scroll
        smoothScrollTo('#about');
      } else {
        // On a sub-page — go home first, then scroll after mount
        window.__navigateTo?.('home');
        setTimeout(() => {
          smoothScrollTo('#about');
        }, 600);
      }
      return;
    }
    // Generic fallback
    smoothScrollTo(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500`}
        style={{
          backgroundColor: scrolled ? 'rgba(10,12,18,0.98)' : 'rgba(10,12,18,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : '0 2px 12px rgba(0,0,0,0.3)',
        }}
      >
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20 py-4 md:py-5 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            data-cursor="hover"
            onClick={(e) => { e.preventDefault(); window.__navigateTo?.('home'); }}
          >
            <div
              className="w-10 h-10 rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <span className="font-bold text-[13px] font-display leading-none" style={{ color: '#fff' }}>FCC</span>
            </div>
            <span className="font-display font-bold text-base tracking-widest uppercase text-white">
              Filter Coffee Co.
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="font-display font-semibold text-[13px] tracking-[0.18em] uppercase transition-colors duration-300 text-white/80 hover:text-white"
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                  data-cursor="hover"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20want%20to%20discuss%20a%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display font-bold text-[13px] px-5 py-2.5 tracking-wider uppercase transition-all duration-300"
                style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-base)' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--text-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; }}
                data-cursor="hover"
              >
                Let's Talk →
              </a>
            </li>
          </ul>

          {/* Hamburger — min 44×44px tap target */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 min-w-[44px] min-h-[44px] items-center justify-center"
            aria-label="Toggle menu"
            data-cursor="hover"
          >
            <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ backgroundColor: 'var(--accent-primary)' }} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ backgroundColor: 'var(--accent-primary)' }} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ backgroundColor: 'var(--accent-primary)' }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-[55] flex flex-col items-center justify-center gap-8"
            style={{ backgroundColor: 'var(--bg-base)', paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            {/* Visible close × button — large tap target */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-2xl font-light"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Close menu"
            >
              ×
            </button>
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleNavClick(link.href)}
                className="headline-lg transition-colors"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-primary)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08 }}
              href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20want%20to%20discuss%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-xl px-8 py-4 uppercase tracking-wider mt-4"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-base)' }}
            >
              Let's Talk →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
