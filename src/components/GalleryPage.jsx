import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

// ─── Gallery Data — Coffee & Creative Agency aesthetic ────────────────────────
const categories = ['All', 'Branding', 'Social Media', 'Production', 'Campaigns', 'Events'];

const galleryItems = [
  {
    id: 1, category: 'Branding',
    img: '/filter-coffee-interior.jpg',
    title: 'Filter Coffee Co. HQ', client: 'Filter Coffee Co.', year: '2024',
    span: 'col-span-2 row-span-2',
    accent: '#c8a96e',
  },
  {
    id: 2, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85',
    title: 'Morning Ritual Series', client: 'NovaBrew', year: '2024',
    span: 'col-span-1 row-span-1',
    accent: '#D8125B',
  },
  {
    id: 3, category: 'Production',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85',
    title: 'Espresso Bar Shoot', client: 'ArcLight Roasters', year: '2023',
    span: 'col-span-1 row-span-2',
    accent: '#d97706',
  },
  {
    id: 4, category: 'Campaigns',
    img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=85',
    title: 'Brew & Belong Campaign', client: 'Vanta Drinks', year: '2024',
    span: 'col-span-1 row-span-1',
    accent: '#059669',
  },
  {
    id: 5, category: 'Events',
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&q=85',
    title: 'Specialty Coffee Summit', client: 'Solaris Coffee', year: '2023',
    span: 'col-span-2 row-span-1',
    accent: '#7c3aed',
  },
  {
    id: 6, category: 'Branding',
    img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=85',
    title: 'Minimalist Packaging', client: 'Kova Collective', year: '2024',
    span: 'col-span-1 row-span-1',
    accent: '#c8a96e',
  },
  {
    id: 7, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=85',
    title: 'Latte Art Reels', client: 'TerraCafe', year: '2023',
    span: 'col-span-1 row-span-1',
    accent: '#D8125B',
  },
  {
    id: 8, category: 'Production',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1000&q=85',
    title: 'Origin Story TVC', client: 'Apex Estates', year: '2024',
    span: 'col-span-2 row-span-1',
    accent: '#d97706',
  },
  {
    id: 9, category: 'Campaigns',
    img: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?w=800&q=85',
    title: 'Cold Brew Launch', client: 'ShiftBrews', year: '2024',
    span: 'col-span-1 row-span-2',
    accent: '#059669',
  },
  {
    id: 10, category: 'Events',
    img: 'https://images.unsplash.com/photo-1524350467553-a2f63f2aff67?w=800&q=85',
    title: 'Roaster\'s Open Night', client: 'Meridian Roasts', year: '2023',
    span: 'col-span-1 row-span-1',
    accent: '#7c3aed',
  },
  {
    id: 11, category: 'Branding',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=85',
    title: 'Artisan Bag Design', client: 'Bloom Origins', year: '2024',
    span: 'col-span-1 row-span-1',
    accent: '#c8a96e',
  },
  {
    id: 12, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1516743619420-154b70a65fea?w=800&q=85',
    title: 'Café Culture Content', client: 'PulseWear x Brew', year: '2024',
    span: 'col-span-2 row-span-1',
    accent: '#D8125B',
  },
];

// ─── Floating Grain Overlay ────────────────────────────────────────────────────
function GrainOverlay() {
  return (
    <svg
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.035]"
      style={{ width: '100%', height: '100%' }}
    >
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

// ─── Shimmer Skeleton ──────────────────────────────────────────────────────────
function ShimmerCard({ span }) {
  return (
    <div className={`relative rounded-2xl overflow-hidden ${span}`} style={{ minHeight: '200px', background: '#111820' }}>
      <motion.div
        className="absolute inset-0"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)',
        }}
      />
    </div>
  );
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(24px)' }}
      onClick={onClose}
    >
      {/* Close */}
      <motion.button
        initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/10 transition-all z-10"
      >
        ✕
      </motion.button>

      {/* Prev */}
      <motion.button
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/10 transition-all z-10"
      >
        ←
      </motion.button>

      {/* Next */}
      <motion.button
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/10 transition-all z-10"
      >
        →
      </motion.button>

      {/* Image */}
      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.88, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 30 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="relative max-w-5xl w-full mx-4 md:mx-20 rounded-2xl overflow-hidden shadow-[0_60px_140px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.img} alt={item.title} className="w-full max-h-[75vh] object-cover" />

        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="absolute top-0 left-0 right-0 h-[3px] origin-left"
          style={{ backgroundColor: item.accent }}
        />

        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/95 via-black/50 to-transparent">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="font-display font-bold text-xs tracking-widest uppercase mb-1"
            style={{ color: item.accent }}
          >
            {item.category} · {item.year}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="text-white font-display font-black text-2xl md:text-3xl tracking-tight mb-1"
          >
            {item.title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.4 }}
            className="text-white/50 font-body text-sm"
          >
            Client: {item.client}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Tilt Card with magnetic pointer tracking ─────────────────────────────────
function GalleryCard({ item, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const cardRef = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20 };
  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    rotateX.set(-dy * 6);
    rotateY.set(dx * 6);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.75,
        delay: index * 0.07,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={`relative overflow-hidden cursor-pointer rounded-2xl ${item.span}`}
      style={{
        minHeight: '200px',
        transformStyle: 'preserve-3d',
        rotateX: springX,
        rotateY: springY,
        perspective: 1000,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(item)}
      data-cursor="hover"
      whileTap={{ scale: 0.98 }}
    >
      {/* Shimmer while loading */}
      {!loaded && <ShimmerCard span="" />}

      {/* Image */}
      <motion.img
        src={item.img}
        alt={item.title}
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: hovered ? 1.1 : 1 }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s' }}
      />

      {/* Dark vignette */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: hovered
            ? 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.1) 100%)'
            : 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 70%)',
        }}
        transition={{ duration: 0.45 }}
      />

      {/* Accent top border on hover */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: item.accent, transformOrigin: 'left' }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      />

      {/* Category badge */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -8 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 left-4 px-3 py-1 text-[10px] font-display font-black tracking-widest uppercase rounded-full"
        style={{ backgroundColor: item.accent, color: '#fff' }}
      >
        {item.category}
      </motion.span>

      {/* Expand icon */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.6, rotate: hovered ? 0 : -45 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 border border-white/25 backdrop-blur-md flex items-center justify-center text-white text-sm"
      >
        ⤢
      </motion.div>

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <motion.p
          animate={{ opacity: hovered ? 0.65 : 0, y: hovered ? 0 : 12 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="text-white/70 font-body text-xs mb-1 tracking-wide"
        >
          {item.client} · {item.year}
        </motion.p>
        <motion.h3
          animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="text-white font-display font-black uppercase leading-tight"
          style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.35rem)', letterSpacing: '-0.02em' }}
        >
          {item.title}
        </motion.h3>

        {/* Animated underline */}
        <motion.div
          className="h-[1.5px] mt-2 rounded-full"
          style={{ backgroundColor: item.accent, transformOrigin: 'left' }}
          animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>

      {/* Gloss shine sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ x: hovered ? ['-100%', '200%'] : '-100%' }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)',
        }}
      />
    </motion.div>
  );
}

// ─── Animated Counter ──────────────────────────────────────────────────────────
function StatItem({ value, label, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center gap-1"
    >
      <span
        className="font-display font-black text-white"
        style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.04em' }}
      >
        {value}
      </span>
      <span className="font-body text-xs tracking-widest uppercase text-white/40">{label}</span>
    </motion.div>
  );
}

// ─── Floating coffee bean decorations ─────────────────────────────────────────
function FloatingBeans() {
  const beans = [
    { size: 8, x: '10%', delay: 0, duration: 6 },
    { size: 5, x: '30%', delay: 1.5, duration: 8 },
    { size: 6, x: '55%', delay: 0.8, duration: 7 },
    { size: 4, x: '75%', delay: 2.2, duration: 9 },
    { size: 7, x: '90%', delay: 0.3, duration: 5.5 },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {beans.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10"
          style={{
            width: b.size, height: b.size,
            left: b.x, bottom: '20%',
            backgroundColor: '#c8a96e',
          }}
          animate={{ y: [0, -80, 0], opacity: [0.1, 0.25, 0.1], scale: [1, 1.3, 1] }}
          transition={{ delay: b.delay, duration: b.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [filteredItems, setFilteredItems] = useState(galleryItems);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter((i) => i.category === activeCategory));
    }
  }, [activeCategory]);

  const openLightbox = useCallback((item) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);
  const goNext = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
  }, [lightboxItem, filteredItems]);
  const goPrev = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
  }, [lightboxItem, filteredItems]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#07090f' }}>
      <GrainOverlay />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[75vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, scale: heroScale }}>
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1800&q=85"
            alt="Gallery hero — specialty coffee event"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(7,9,15,0.2) 0%, rgba(7,9,15,0.98) 100%)' }}
          />
        </motion.div>

        <FloatingBeans />

        <motion.div className="relative z-10 w-full pl-8 pr-4 md:pl-20 md:pr-10 pb-20" style={{ opacity: heroOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display font-bold text-[#c8a96e] text-xs tracking-[0.35em] uppercase mb-5 flex items-center gap-3"
          >
            <motion.span
              className="w-8 h-px bg-[#c8a96e]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{ transformOrigin: 'left' }}
            />
            Our Creative Work
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              className="font-display font-black text-white uppercase leading-none"
              style={{ fontSize: 'clamp(4rem, 12vw, 12rem)', letterSpacing: '-0.04em' }}
            >
              Gallery
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="text-white/40 font-body text-base mt-4 max-w-md"
          >
            Stories brewed in pixels, poured with purpose.
          </motion.p>
        </motion.div>

        {/* Scrolling ticker */}
        <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden" style={{ backgroundColor: '#c8a96e' }}>
          <div className="flex whitespace-nowrap py-2">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="flex"
            >
              {[...Array(16)].map((_, i) => (
                <span
                  key={i}
                  className="inline-block font-display font-black text-[#07090f] text-sm tracking-widest uppercase mx-8"
                >
                  BRANDING ☕ SOCIAL MEDIA ☕ PRODUCTION ☕ CAMPAIGNS ☕ EVENTS ☕
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────── */}
      <section className="border-b border-white/5" style={{ backgroundColor: '#0d1117' }}>
        <div className="max-w-5xl mx-auto px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <StatItem value="150+" label="Projects Delivered" delay={0} />
          <StatItem value="60+" label="Brand Clients" delay={0.1} />
          <StatItem value="10+" label="Years of Craft" delay={0.2} />
          <StatItem value="4x" label="Avg. ROAS" delay={0.3} />
        </div>
      </section>

      {/* ── Filter Bar ───────────────────────────────────────────────────── */}
      <section
        className="sticky top-[68px] z-30 border-b border-white/8 py-4 pl-6 pr-4 md:pl-20 md:pr-8"
        style={{ backgroundColor: 'rgba(7,9,15,0.96)', backdropFilter: 'blur(20px)' }}
      >
        <div className="flex items-center gap-3 overflow-x-auto">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileTap={{ scale: 0.93 }}
                className="relative flex-shrink-0 font-display font-bold text-[13px] tracking-widest uppercase px-5 py-2.5 rounded-full transition-colors duration-300 overflow-hidden"
                style={{
                  backgroundColor: active ? '#c8a96e' : 'rgba(255,255,255,0.04)',
                  color: active ? '#07090f' : 'rgba(255,255,255,0.45)',
                  border: `1px solid ${active ? '#c8a96e' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                {cat}
                {active && (
                  <motion.div
                    layoutId="filterPill"
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ backgroundColor: '#c8a96e' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </motion.button>
            );
          })}
          <span className="ml-auto flex-shrink-0 font-body text-[13px] text-white/25">
            {filteredItems.length} work{filteredItems.length !== 1 ? 's' : ''}
          </span>
        </div>
      </section>

      {/* ── Grid ─────────────────────────────────────────────────────────── */}
      <section className="pl-4 pr-8 md:pl-10 md:pr-24 lg:pl-16 lg:pr-32 py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[220px]"
          >
            {filteredItems.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} onClick={openLightbox} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="relative pl-6 pr-4 md:pl-24 md:pr-10 py-28 border-t border-white/8 text-center overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(200,169,110,0.08) 0%, transparent 70%)',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-[#c8a96e] text-xs tracking-[0.35em] uppercase mb-6"
        >
          ✦ Let's Create Something
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, ease: [0.23, 1, 0.32, 1], duration: 0.8 }}
          className="font-display font-black text-white uppercase leading-none mb-10"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', letterSpacing: '-0.04em' }}
        >
          Your brand.<br />Our canvas.
        </motion.h2>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(200,169,110,0.35)' }}
          whileTap={{ scale: 0.97 }}
          href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20saw%20your%20gallery%20and%20want%20to%20work%20together!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-10 py-5 transition-all duration-300"
          style={{ backgroundColor: '#c8a96e', color: '#07090f' }}
          data-cursor="hover"
        >
          Start a Project →
        </motion.a>
      </section>

      {/* ── Lightbox ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox
            item={lightboxItem}
            onClose={closeLightbox}
            onNext={goNext}
            onPrev={goPrev}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
