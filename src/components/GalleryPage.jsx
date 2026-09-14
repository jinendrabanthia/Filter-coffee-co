import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// ─── Gallery Data ─────────────────────────────────────────────────────────────
const categories = ['All', 'Branding', 'Social Media', 'Production', 'Campaigns', 'Events'];

const galleryItems = [
  {
    id: 1, category: 'Branding',
    img: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80',
    title: 'Luminary Co. Rebrand', client: 'Luminary Co.', year: '2024',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
    title: 'Viral Reel Campaign', client: 'NovaBrew', year: '2024',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3, category: 'Production',
    img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80',
    title: 'Product Shoot Series', client: 'ArcLight', year: '2023',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 4, category: 'Campaigns',
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=80',
    title: 'Q4 Performance Drive', client: 'Vanta Finance', year: '2024',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 5, category: 'Events',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80',
    title: 'Brand Launch Night', client: 'Solaris Drinks', year: '2023',
    span: 'col-span-2 row-span-1',
  },
  {
    id: 6, category: 'Branding',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
    title: 'Visual Identity System', client: 'Kova Collective', year: '2024',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 7, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80',
    title: 'Instagram Growth Sprint', client: 'TerraCycle', year: '2023',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 8, category: 'Production',
    img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    title: 'Hero TVC Production', client: 'Apex Motors', year: '2024',
    span: 'col-span-2 row-span-1',
  },
  {
    id: 9, category: 'Campaigns',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    title: 'Digital Performance', client: 'ShiftBank', year: '2024',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 10, category: 'Events',
    img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&q=80',
    title: 'Annual Gala Coverage', client: 'Meridian Group', year: '2023',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 11, category: 'Branding',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    title: 'Packaging Design', client: 'Bloom Organics', year: '2024',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 12, category: 'Social Media',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80',
    title: 'Influencer Collab Series', client: 'PulseWear', year: '2024',
    span: 'col-span-2 row-span-1',
  },
];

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
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <motion.button
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all z-10"
      >
        ✕
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all z-10"
      >
        ←
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all z-10"
      >
        →
      </motion.button>

      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="relative max-w-5xl w-full mx-20 rounded-2xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.img} alt={item.title} className="w-full max-h-[75vh] object-cover" />
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          <p className="text-[#0891b2] font-display font-bold text-xs tracking-widest uppercase mb-1">{item.category} · {item.year}</p>
          <h3 className="text-white font-display font-black text-2xl md:text-3xl tracking-tight mb-1">{item.title}</h3>
          <p className="text-white/60 font-body text-sm">Client: {item.client}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Gallery Card ─────────────────────────────────────────────────────────────
function GalleryCard({ item, index, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className={`relative overflow-hidden cursor-pointer group rounded-xl ${item.span}`}
      style={{ minHeight: '200px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(item)}
      data-cursor="hover"
    >
      <motion.img
        src={item.img}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{
          background: hovered
            ? 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)'
            : 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.0) 60%)',
        }}
        transition={{ duration: 0.4 }}
      />

      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 left-4 px-3 py-1 text-[10px] font-display font-bold tracking-widest uppercase rounded-full"
        style={{ backgroundColor: '#0891b2', color: '#fff' }}
      >
        {item.category}
      </motion.span>

      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 border border-white/30 backdrop-blur-md flex items-center justify-center text-white text-sm"
      >
        ⤢
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <motion.p
          animate={{ opacity: hovered ? 0.7 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-white/70 font-body text-xs mb-1"
        >
          {item.client} · {item.year}
        </motion.p>
        <motion.h3
          animate={{ y: hovered ? 0 : 6, opacity: hovered ? 1 : 0.85 }}
          transition={{ duration: 0.35 }}
          className="text-white font-display font-black uppercase leading-tight"
          style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.4rem)', letterSpacing: '-0.02em' }}
        >
          {item.title}
        </motion.h3>
      </div>
    </motion.div>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatItem({ value, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-display font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.04em' }}>{value}</span>
      <span className="font-body text-xs tracking-widest uppercase text-white/50">{label}</span>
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

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter(i => i.category === activeCategory));
    }
  }, [activeCategory]);

  const openLightbox = useCallback((item) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);
  const goNext = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex(i => i.id === lightboxItem.id);
    setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
  }, [lightboxItem, filteredItems]);
  const goPrev = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex(i => i.id === lightboxItem.id);
    setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
  }, [lightboxItem, filteredItems]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#07090f' }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80"
            alt="Gallery hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(7,9,15,0.3) 0%, rgba(7,9,15,0.98) 100%)' }} />
        </motion.div>

        <motion.div className="relative z-10 w-full px-8 md:px-16 pb-16" style={{ opacity: heroOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display font-bold text-[#0891b2] text-xs tracking-[0.35em] uppercase mb-4 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[#0891b2]" />
            Our Creative Work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black text-white uppercase leading-none"
            style={{ fontSize: 'clamp(4rem, 12vw, 12rem)', letterSpacing: '-0.04em' }}
          >
            Gallery
          </motion.h1>
        </motion.div>

        {/* Scrolling ticker */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#0891b2] py-2 overflow-hidden">
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="flex"
            >
              {[...Array(12)].map((_, i) => (
                <span key={i} className="inline-block font-display font-black text-white text-sm tracking-widest uppercase mx-8">
                  BRANDING ✦ SOCIAL MEDIA ✦ PRODUCTION ✦ CAMPAIGNS ✦ EVENTS ✦
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────── */}
      <section className="border-b border-white/10" style={{ backgroundColor: '#0d1117' }}>
        <div className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <StatItem value="150+" label="Projects Delivered" />
          <StatItem value="60+" label="Brand Clients" />
          <StatItem value="10+" label="Years of Craft" />
          <StatItem value="4x" label="Avg. ROAS" />
        </div>
      </section>

      {/* ── Filter Bar ───────────────────────────────────────────────────── */}
      <section className="sticky top-[64px] z-30 border-b border-white/10 py-4 px-6 md:px-12" style={{ backgroundColor: 'rgba(7,9,15,0.95)', backdropFilter: 'blur(16px)' }}>
        <div className="flex items-center gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0 font-display font-bold text-xs tracking-widest uppercase px-5 py-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: activeCategory === cat ? '#0891b2' : 'rgba(255,255,255,0.05)',
                color: activeCategory === cat ? '#fff' : 'rgba(255,255,255,0.5)',
                border: `1px solid ${activeCategory === cat ? '#0891b2' : 'rgba(255,255,255,0.1)'}`,
              }}
            >
              {cat}
            </motion.button>
          ))}
          <span className="ml-auto flex-shrink-0 font-body text-xs text-white/30">
            {filteredItems.length} work{filteredItems.length !== 1 ? 's' : ''}
          </span>
        </div>
      </section>

      {/* ── Grid ─────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[220px]"
          >
            {filteredItems.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} onClick={openLightbox} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="px-8 md:px-16 py-24 border-t border-white/10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-[#0891b2] text-xs tracking-[0.35em] uppercase mb-6"
        >
          ✦ Let's Create Something
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-black text-white uppercase leading-none mb-10"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', letterSpacing: '-0.04em' }}
        >
          Your brand.<br />Our canvas.
        </motion.h2>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20saw%20your%20gallery%20and%20want%20to%20work%20together!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-10 py-5 transition-all duration-300 hover:opacity-80"
          style={{ backgroundColor: '#0891b2', color: '#fff' }}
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
