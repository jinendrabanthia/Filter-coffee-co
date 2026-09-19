import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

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

// ─── Simple 3D Scroll Scenes (Stable Layout) ──────────────────────────────
function AnimatedScenes({ service }) {
  const scenes = service.scenes || [
    { eyebrow: "OUR APPROACH", title: "Pick a thing.\nMake it move.", description: service.description, image: service.contentImg },
    { eyebrow: "SCROLL ANIMATIONS", title: "Pin. Scrub.\nParallax.", description: "Pinned sections, scroll-scrubbed timelines, layered parallax.", image: service.heroImg },
    { eyebrow: "FINAL TOUCH", title: "Zoom into\nperfection.", description: "Focus on the fine details that convert visitors into loyal customers.", image: service.contentImg }
  ];

  return (
    <div className="w-full bg-[#07090f] py-20 overflow-hidden flex flex-col gap-32">
      
      {/* ── Scene 1: Right to Left ── */}
      <section className="px-6 md:px-12 lg:px-20 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center max-w-[1800px] mx-auto">
          <motion.div
            className="lg:w-4/12 text-left z-20"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="font-display font-bold text-xs tracking-[0.2em] uppercase mb-5" style={{ color: service.accent }}>{scenes[0].eyebrow}</h4>
            <h3 className="text-[2.5rem] md:text-[3.2rem] lg:text-[3.8rem] leading-[1.15] text-[#e8e8e8] mb-6 font-serif whitespace-pre-line">{scenes[0].title}</h3>
            <p className="text-lg md:text-xl text-[#a1a1aa] font-body max-w-[95%]">{scenes[0].description}</p>
          </motion.div>
          
          <div className="lg:w-8/12 w-full perspective-[1500px]">
            <motion.div
              className="relative w-full rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              style={{ paddingBottom: '55%' }}
              initial={{ opacity: 0, x: 200, rotateY: 45, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            >
              <img src={scenes[0].image} alt="Scene 1" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] -z-10 blur-[100px] pointer-events-none"
                style={{ background: `radial-gradient(circle, ${service.accent}33 0%, transparent 70%)` }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Scene 2: Left to Right ── */}
      <section className="px-6 md:px-12 lg:px-20 w-full">
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center max-w-[1800px] mx-auto">
          <div className="lg:w-8/12 w-full perspective-[1500px]">
            <motion.div
              className="relative w-full rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              style={{ paddingBottom: '55%' }}
              initial={{ opacity: 0, x: -200, rotateY: -45, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            >
              <img src={scenes[1].image} alt="Scene 2" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] -z-10 blur-[100px] pointer-events-none"
                style={{ background: `radial-gradient(circle, ${service.accent}33 0%, transparent 70%)` }}
              />
            </motion.div>
          </div>
          
          <motion.div
            className="lg:w-4/12 text-left z-20"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="font-display font-bold text-xs tracking-[0.2em] uppercase mb-5" style={{ color: service.accent }}>{scenes[1].eyebrow}</h4>
            <h3 className="text-[2.5rem] md:text-[3.2rem] lg:text-[3.8rem] leading-[1.15] text-[#e8e8e8] mb-6 font-serif whitespace-pre-line">{scenes[1].title}</h3>
            <p className="text-lg md:text-xl text-[#a1a1aa] font-body max-w-[95%]">{scenes[1].description}</p>
          </motion.div>
        </div>
      </section>

      {/* ── Scene 3: Zoom In ── */}
      <section className="px-6 md:px-12 lg:px-20 max-w-[1800px] mx-auto w-full pt-12 pb-24 text-center">
        <div className="w-full perspective-[1500px]">
          <motion.div
            className="relative w-full rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            style={{ paddingBottom: '45%' }}
            initial={{ opacity: 0, scale: 0.7, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <img src={scenes[2].image} alt="Scene 3" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50" /> {/* Dark overlay for text readability */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none" />
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] -z-10 blur-[150px] pointer-events-none"
              style={{ background: `radial-gradient(circle, ${service.accent}44 0%, transparent 70%)` }}
            />
            
            {/* Text superimposed inside the image */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 z-20 pointer-events-none"
            >
              <h4 className="font-display font-bold text-xs tracking-[0.2em] uppercase mb-5 drop-shadow-md" style={{ color: service.accent }}>{scenes[2].eyebrow}</h4>
              <h3 className="text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] leading-[1.1] text-white mb-6 font-serif whitespace-pre-line drop-shadow-xl">{scenes[2].title}</h3>
              <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-body drop-shadow-md max-w-3xl">{scenes[2].description}</p>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ServiceDetailPage({ service }) {
  const heroRef = useRef(null);
  
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service]);

  if (!service) return null;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#07090f' }}>
      <GrainOverlay />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[75vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, scale: heroScale }}>
          <img
            src={service.heroImg || "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1800&q=85"}
            alt={`${service.title} hero`}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(7,9,15,0.2) 0%, rgba(7,9,15,0.98) 100%)' }}
          />
        </motion.div>

        <motion.div className="relative z-10 w-full px-8 md:px-16 pb-20" style={{ opacity: heroOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display font-bold text-xs tracking-[0.35em] uppercase mb-5 flex items-center gap-3"
            style={{ color: service.accent }}
          >
            <motion.span
              className="w-8 h-px"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{ backgroundColor: service.accent, transformOrigin: 'left' }}
            />
            Services / {service.title}
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              className="font-display font-black text-white uppercase leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 10rem)', letterSpacing: '-0.04em' }}
            >
              {service.title}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="text-white/40 font-body text-base mt-4 max-w-md"
          >
            {service.description || "Elevating your brand with bold ideas and tailored execution."}
          </motion.p>
        </motion.div>

        {/* Scrolling ticker */}
        <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden" style={{ backgroundColor: service.accent }}>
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
                  {service.title} ☕ CREATIVE AGENCY ☕ FILTER COFFEE CO ☕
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

      {/* ── Scroll Animated Scenes ──────────────────────────────────────────────── */}
      <AnimatedScenes service={service} />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="relative px-8 md:px-16 py-28 border-t border-white/8 text-center overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${service.accent}20 0%, transparent 70%)`,
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-xs tracking-[0.35em] uppercase mb-6"
          style={{ color: service.accent }}
        >
          ✦ Ready to Start?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, ease: [0.23, 1, 0.32, 1], duration: 0.8 }}
          className="font-display font-black text-white uppercase leading-none mb-10"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', letterSpacing: '-0.04em' }}
        >
          Let's Elevate<br />Your {service.title}
        </motion.h2>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.04, boxShadow: `0 0 40px ${service.accent}55` }}
          whileTap={{ scale: 0.97 }}
          href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.%2C%20I%20want%20to%20discuss%20your%20services!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-10 py-5 transition-all duration-300"
          style={{ backgroundColor: service.accent, color: '#07090f' }}
          data-cursor="hover"
        >
          Contact Us →
        </motion.a>
      </section>
    </div>
  );
}
