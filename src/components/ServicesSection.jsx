import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

// Detect touch/hover-none devices for disabling card tilt
function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  }, []);
  return isTouch;
}

const services = [
  {
    id: '01',
    title: 'Digital Marketing',
    desc: 'Full-funnel campaigns that actually convert. No fluff.',
    bg: '#D8125B',          // accent-primary
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '02',
    title: 'Social Media',
    desc: 'Content that stops thumbs. Growth that compounds.',
    bg: '#dce7e9',          // bg-surface
    text: '#1e293b',
    accent: '#D8125B',
  },
  {
    id: '03',
    title: 'Production',
    desc: 'Shoots, reels, campaigns. Premium quality, on budget.',
    bg: '#F23F7E',          // accent-secondary (teal)
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '04',
    title: 'Influencer Marketing',
    desc: 'Right voices. Real audiences. Authentic reach.',
    bg: '#c5d8da',          // deep teal-black
    text: '#F23F7E',
    accent: '#1e293b',
  },
  {
    id: '05',
    title: 'Content',
    desc: 'Copy that bites. Visuals that slap. Stories that sell.',
    bg: '#1e293b',          // warm off-white
    text: '#eef5f6',
    accent: '#D8125B',
  },
  {
    id: '06',
    title: 'Ads',
    desc: 'Meta. Google. YouTube. Every rupee working overtime.',
    bg: '#D8125B',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '07',
    title: 'Creative',
    desc: 'Branding, design, identity. Loud and unforgettable.',
    bg: '#dce7e9',
    text: '#1e293b',
    accent: '#F23F7E',
  },
  {
    id: '08',
    title: 'Events',
    desc: 'IRL experiences that live on in timelines for weeks.',
    bg: '#1e293b',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '09',
    title: 'PR',
    desc: 'Press that sticks. Narratives that spread. Clout that lasts.',
    bg: '#c5d8da',
    text: '#F23F7E',
    accent: '#1e293b',
  },
];

function ServiceCard({ service, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e) => {
    if (isTouch) return; // No tilt on touch devices
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const y = -(e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    setTilt({ x: x * 8, y: y * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -2 : 1 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 3 === 0 ? 1 : index % 3 === 1 ? -0.5 : 0.5 }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        backgroundColor: service.bg,
        color: service.text,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease',
      }}
      className="relative p-6 md:p-8 overflow-hidden group cursor-none"
      data-cursor="hover"
    >
      {/* Number */}
      <div
        className="absolute top-4 right-5 font-display font-black opacity-10 select-none pointer-events-none"
        style={{ fontSize: '5rem', color: service.accent, lineHeight: 1 }}
      >
        {service.id}
      </div>

      {/* Sticker-style circle accent */}
      <div
        className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-20"
        style={{ background: service.accent }}
      />

      {/* Content */}
      <div className="relative z-10">
        <p
          className="font-display font-bold text-xs tracking-[0.2em] uppercase mb-4 opacity-60"
          style={{ color: service.accent }}
        >
          {service.id} ─
        </p>
        <h3
          className="font-display font-black uppercase leading-none mb-4"
          style={{
            fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)',
            color: service.text,
            letterSpacing: '-0.02em',
          }}
        >
          {service.title}
        </h3>
        <p className="font-body text-sm md:text-base leading-relaxed opacity-80">
          {service.desc}
        </p>

        {/* Arrow — hover on desktop, always visible on mobile/touch */}
        <div
          className="mt-6 inline-flex items-center gap-2 font-display font-bold text-xs tracking-wider uppercase
            opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
          style={{ color: service.accent }}
        >
          Explore <span>→</span>
        </div>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
        style={{ background: service.accent }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRef(null);

  return (
    <section ref={ref} id="services" className="relative py-24 md:py-40 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Section label */}
      <div className="max-w-[1600px] mx-auto pl-10 pr-4 md:pl-24 md:pr-8 lg:pl-40 lg:pr-12 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true }}
        >
          <p className="tracked-out mb-4" style={{ color: 'var(--text-muted)' }}>✦ What We Do</p>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <h2 className="headline-xl" style={{ color: 'var(--text-primary)' }}>
              Our{' '}
              <span style={{ color: 'var(--accent-primary)' }}>Services</span>
            </h2>
            <p className="font-body max-w-xs text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Nine specialisms. One relentless pursuit — making your brand impossible to ignore.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Asymmetric services grid */}
      <div
        className="max-w-[1600px] mx-auto pl-4 pr-10 md:pl-8 md:pr-24 lg:pl-12 lg:pr-32"
        style={{
          display: 'grid',
          // min(280px, 100%) ensures single-column on 375px mobile, multi-col on wider screens
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
          gap: '1px',
          background: 'var(--bg-surface)',
        }}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>

      {/* Floating decorative text */}
      <div
        className="absolute -right-10 top-1/2 -translate-y-1/2 font-display font-black select-none pointer-events-none -rotate-90"
        style={{ fontSize: '10vw', letterSpacing: '0.3em', whiteSpace: 'nowrap', color: 'var(--bg-surface)' }}
      >
        SERVICES ✦ SERVICES
      </div>
    </section>
  );
}
