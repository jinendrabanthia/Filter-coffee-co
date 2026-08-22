import { motion } from 'framer-motion';

const footerLinks = {
  Services: ['Digital Marketing', 'Social Media', 'Production', 'Influencer Marketing', 'Content', 'Ads', 'Creative', 'Events', 'PR'],
  Company: ['About Us', 'Our Work', 'Stats', 'Careers', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility Statement'],
  Connect: ['Instagram', 'LinkedIn', 'Twitter / X', 'YouTube'],
};

const routeHrefs = {
  'About Us': '#about',
  'Our Work': '#work',
  'Stats': '#stats',
  'Careers': '#/careers',
  'Contact': '#contact',
  'Privacy Policy': '#/privacy',
  'Terms of Service': '#/terms',
  'Cookie Policy': '#/cookies',
  'Accessibility Statement': '#/accessibility',
};

const socials = [
  { label: 'IG', href: 'https://www.instagram.com/filtercoffeeco/', title: 'Instagram' },
  { label: 'LI', href: 'https://www.linkedin.com/company/filter-coffee-co/', title: 'LinkedIn' },
  { label: 'WA', href: 'https://wa.me/919820710033', title: 'WhatsApp' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#FFD000] overflow-hidden">
      {/* Top decorative band */}
      <div className="bg-[#0A0A0A] py-6 px-6 md:px-12 overflow-hidden">
        <div className="flex whitespace-nowrap">
          <div className="marquee-track" style={{ animationDuration: '20s' }}>
            {[...Array(4)].map((_, i) => (
              <span
                key={i}
                className="inline-block font-display font-black text-[#FFD000] uppercase text-lg tracking-widest mx-8"
              >
                FILTER COFFEE CO. ✦ AAM YOU? ✦ EST. 2014 ✦ MAKING BRANDS LOUDER ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 pt-16 pb-8">
        {/* Top row — Logo + tagline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-16 border-b border-[#0A0A0A]/20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-[#0A0A0A] flex items-center justify-center">
                <span className="text-[#FFD000] font-display font-black text-sm leading-none">FC</span>
              </div>
              <span className="font-display font-black text-[#0A0A0A] text-xl uppercase tracking-widest">
                Filter Coffee Co.
              </span>
            </motion.div>
            <p className="font-body text-[#0A0A0A]/70 text-base max-w-sm leading-relaxed">
              A full-service creative marketing agency brewing bold ideas since 2014. Young. Loud. Unstoppable.
            </p>
          </div>

          {/* Big CTA */}
          <a
            href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20want%20to%20discuss%20a%20project!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-[#0A0A0A] text-[#FFD000] font-display font-black text-sm tracking-widest uppercase px-8 py-5 hover:bg-[#FE330A] hover:text-white transition-colors duration-300 group"
            data-cursor="hover"
          >
            <span>Start a Project</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-black text-[#0A0A0A] uppercase text-xs tracking-[0.3em] mb-6">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => {
                  const href = (category === 'Company' || category === 'Legal')
                    ? (routeHrefs[link] || '#')
                    : '#';
                  const isRoute = href.startsWith('#/');
                  const routeName = href.replace('#/', '');
                  
                  return (
                    <li key={link}>
                      <a
                        href={href}
                        onClick={isRoute ? (e) => { e.preventDefault(); window.__navigateTo?.(routeName); } : undefined}
                        className="font-body text-[#0A0A0A]/60 text-sm hover:text-[#0A0A0A] hover:font-semibold transition-all duration-200"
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
            <h4 className="font-display font-black text-[#0A0A0A] uppercase text-xs tracking-[0.3em] mb-6">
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
                  className="inline-flex items-center gap-3 font-display font-bold text-xs tracking-widest uppercase text-[#0A0A0A]/60 hover:text-[#0A0A0A] transition-colors duration-200 group"
                  data-cursor="hover"
                >
                  <span className="w-8 h-8 border border-[#0A0A0A]/30 flex items-center justify-center group-hover:bg-[#0A0A0A] group-hover:text-[#FFD000] transition-all duration-300 text-[10px]">
                    {s.label}
                  </span>
                  <span>{s.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Address / contact strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#0A0A0A]/20">
          <div className="flex flex-wrap gap-6">
            <a
              href="https://wa.me/919820710033"
              className="font-body text-[#0A0A0A]/60 text-sm hover:text-[#0A0A0A] transition-colors"
              data-cursor="hover"
            >
              📱 +91 98207 10033
            </a>
            <span className="font-body text-[#0A0A0A]/60 text-sm">
              📍 India
            </span>
          </div>
          <p className="font-body text-[#0A0A0A]/50 text-xs">
            © {year} Filter Coffee Co. All rights reserved. Don't be basic.
          </p>
        </div>

        {/* ── Developer credits — very bottom ── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-2">
          <p className="font-body text-[#0A0A0A]/40 text-[11px] tracking-wide text-center md:text-left">
            Website designed & developed by{' '}
            <span className="font-semibold text-[#0A0A0A]/60">Jinendra Banthia</span>
            {' '}&amp;{' '}
            <span className="font-semibold text-[#0A0A0A]/60">Arnav Sharma</span>
          </p>
          <div className="flex items-center gap-4 text-[11px] font-body text-[#0A0A0A]/40">
            <a
              href="tel:+919124483008"
              className="hover:text-[#0A0A0A]/70 transition-colors"
              data-cursor="hover"
            >
              +91 91244 83008
            </a>
            <span>·</span>
            <a
              href="mailto:jinendra.banthia.iter@gmail.com"
              className="hover:text-[#0A0A0A]/70 transition-colors"
              data-cursor="hover"
            >
              jinendra.banthia.iter@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
