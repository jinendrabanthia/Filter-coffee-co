import { motion } from 'framer-motion';

const footerLinks = {
  Services: ['Digital Marketing', 'Social Media', 'Production', 'Influencer Marketing', 'Content', 'Ads', 'Creative', 'Events', 'PR'],
  Company: ['About Us', 'Our Work', 'Stats', 'Careers', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility Statement'],
  Connect: ['Instagram', 'LinkedIn', 'Twitter / X', 'YouTube'],
};

const routeHrefs = {
  // Services — redirects to each service detail page (same as clicking the 3D cube)
  'Digital Marketing': '#/service-digital-marketing',
  'Social Media': '#/service-social-media',
  'Production': '#/service-production',
  'Influencer Marketing': '#/service-influencer',
  'Content': '#/service-content',
  'Ads': '#/service-ads',
  'Creative': '#/service-creative',
  'Events': '#/service-events',
  'PR': '#/service-pr',

  // Company
  'About Us': '#about',
  'Our Work': '#/work',
  'Stats': '#stats',
  'Careers': '#/careers',
  'Contact': '#/contact',

  // Legal
  'Privacy Policy': '#/privacy',
  'Terms of Service': '#/terms',
  'Cookie Policy': '#/cookies',
  'Accessibility Statement': '#/accessibility',

  // Connect
  'Instagram': 'https://www.instagram.com/filtercoffeeco/',
  'LinkedIn': 'https://www.linkedin.com/company/filter-coffee-co/',
  'Twitter / X': 'https://x.com/filtercoffeeco',
  'YouTube': 'https://www.youtube.com/@filtercoffeeco',
};

const socials = [
  { label: 'IG', href: 'https://www.instagram.com/filtercoffeeco/', title: 'Instagram' },
  { label: 'LI', href: 'https://www.linkedin.com/company/filter-coffee-co/', title: 'LinkedIn' },
  { label: 'WA', href: 'https://wa.me/919820710033', title: 'WhatsApp' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    if (!href || href === '#') return;
    if (href.startsWith('http')) return; // External link: default target="_blank" behavior

    e.preventDefault();
    if (href.startsWith('#/')) {
      const routeName = href.replace('#/', '');
      window.__navigateTo?.(routeName);
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.__navigateTo?.('home');
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      }
    }
  };

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: 'var(--accent-primary)' }}>
      {/* Top decorative band */}
      <div className="py-6 pl-4 pr-4 md:pl-10 md:pr-10 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="flex whitespace-nowrap">
          <div className="marquee-track" style={{ animationDuration: '20s' }}>
            {[...Array(4)].map((_, i) => (
              <span
                key={i}
                className="inline-block font-display font-black uppercase text-lg tracking-widest mx-8"
                style={{ color: 'var(--accent-primary)' }}
              >
                FILTER COFFEE CO. ✦ ARE YOU IN? ✦ EST. 2014 ✦ MAKING BRANDS LOUDER ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-[1600px] mx-auto pl-10 pr-6 md:pl-20 md:pr-10 lg:pl-32 lg:pr-16 pt-16 pb-8">
        {/* Top row — Logo + tagline */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-16"
          style={{ borderBottom: '1px solid rgba(17,17,16,0.2)' }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4 cursor-pointer"
              onClick={() => window.__navigateTo?.('home')}
              data-cursor="hover"
            >
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: 'var(--bg-base)' }}>
                <span className="font-display font-black text-sm leading-none" style={{ color: 'var(--accent-primary)' }}>FCC</span>
              </div>
              <span className="font-display font-black text-xl uppercase tracking-widest" style={{ color: 'var(--bg-base)' }}>
                Filter Coffee Co.
              </span>
            </motion.div>
            <p className="font-body text-base max-w-sm leading-relaxed text-center" style={{ color: 'rgba(17,17,16,0.7)' }}>
              A full-service creative marketing agency brewing bold ideas since 2014. Young. Loud. Unstoppable.
            </p>
          </div>

          {/* Big CTA */}
          <a
            href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20want%20to%20discuss%20a%20project!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 font-display font-black text-sm tracking-widest uppercase px-8 py-5 transition-colors duration-300 group"
            style={{ backgroundColor: 'var(--bg-base)', color: 'var(--accent-primary)' }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#F23F7E';
              e.currentTarget.style.color = '#eef5f6';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'var(--bg-base)';
              e.currentTarget.style.color = 'var(--accent-primary)';
            }}
            data-cursor="hover"
          >
            <span>Start a Project</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>

        <div style={{ paddingLeft: '3ch' }}>
          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-display font-black uppercase text-xs tracking-[0.3em] mb-6" style={{ color: 'var(--bg-base)' }}>
                  {category}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => {
                    const href = routeHrefs[link] || '#';
                    const isExternal = href.startsWith('http');

                    return (
                      <li key={link}>
                        <a
                          href={href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          onClick={(e) => handleLinkClick(e, href)}
                          className="font-body text-sm transition-all duration-200"
                          style={{ color: 'rgba(17,17,16,0.6)' }}
                          onMouseEnter={e => {
                            e.currentTarget.style.color = 'var(--bg-base)';
                            e.currentTarget.style.fontWeight = '600';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.color = 'rgba(17,17,16,0.6)';
                            e.currentTarget.style.fontWeight = '400';
                          }}
                          data-cursor="hover"
                        >
                          {link}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* Social icons column */}
            <div>
              <h4 className="font-display font-black uppercase text-xs tracking-[0.3em] mb-6" style={{ color: 'var(--bg-base)' }}>
                Socials
              </h4>
              <div className="flex flex-col gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.title}
                    className="inline-flex items-center gap-3 font-display font-bold text-xs tracking-widest uppercase transition-colors duration-200 group"
                    style={{ color: 'rgba(17,17,16,0.6)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--bg-base)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(17,17,16,0.6)'}
                    data-cursor="hover"
                  >
                    <span
                      className="w-8 h-8 flex items-center justify-center text-[10px] transition-all duration-300 group-hover:text-[var(--accent-primary)]"
                      style={{ border: '1px solid rgba(17,17,16,0.3)' }}
                      onMouseEnter={e => {
                        e.currentTarget.style.backgroundColor = 'var(--bg-base)';
                        e.currentTarget.style.color = 'var(--accent-primary)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '';
                      }}
                    >
                      {s.label}
                    </span>
                    <span>{s.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Address / contact strip */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8"
            style={{ borderBottom: '1px solid rgba(17,17,16,0.2)' }}
          >
            <div className="flex flex-wrap gap-6">
              <a
                href="https://wa.me/919820710033"
                className="font-body text-sm transition-colors"
                style={{ color: 'rgba(17,17,16,0.6)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--bg-base)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(17,17,16,0.6)'}
                data-cursor="hover"
              >
                📱 +91 98207 10033
              </a>
              <span className="font-body text-sm" style={{ color: 'rgba(17,17,16,0.6)' }}>
                📍 India
              </span>
            </div>
            <p className="font-body text-xs" style={{ color: 'rgba(17,17,16,0.5)' }}>
              © {year} Filter Coffee Co. All rights reserved. Don't be basic.
            </p>
          </div>

          {/* Developer credits */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
            <p className="font-body text-[13px] md:text-[14px] tracking-wide text-center md:text-left" style={{ color: 'rgba(17,17,16,0.5)' }}>
              Website designed &amp; developed by{' '}
              <span className="font-bold" style={{ color: '#1e293b' }}>Jinendra Banthia</span>
              {' '}&amp;{' '}
              <span className="font-bold" style={{ color: '#1e293b' }}>Arnab Sharma</span>
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 text-[13px] md:text-[14px] font-body">
              <a
                href="tel:+919124483008"
                className="font-semibold transition-colors duration-200"
                style={{ color: '#1e293b' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = '#1e293b'}
                data-cursor="hover"
              >
                +91 91244 83008
              </a>
              <span style={{ color: 'rgba(17,17,16,0.35)' }}>·</span>
              <a
                href="mailto:jinendra.banthia.iter@gmail.com"
                className="font-semibold transition-colors duration-200"
                style={{ color: '#1e293b' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = '#1e293b'}
                data-cursor="hover"
              >
                jinendra.banthia.iter@gmail.com
              </a>
              <span style={{ color: 'rgba(17,17,16,0.35)' }}>·</span>
              <a
                href="mailto:arnabsharma44@gmail.com"
                className="font-semibold transition-colors duration-200"
                style={{ color: '#1e293b' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = '#1e293b'}
                data-cursor="hover"
              >
                arnabsharma44@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
