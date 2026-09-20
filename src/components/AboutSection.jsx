'use client';
import { useState, useRef, useEffect } from 'react';

import { motion, useMotionValue, useTransform, animate, useSpring } from 'framer-motion';


// ─── Framer Motion variants ───────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.5, staggerChildren: 0.13 } },
};

const lineReveal = {
  hidden: { y: '105%', opacity: 0, filter: 'blur(6px)' },
  visible: {
    y: '0%', opacity: 1, filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 55, damping: 17 },
  },
};

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0, opacity: 1,
    transition: { type: 'spring', stiffness: 55, damping: 17 },
  },
};

// ─── Magnetic Button ──────────────────────────────────────────────────────────
function MagneticButton({ onClick, children }) {
  const btnRef = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 20 });
  const y = useSpring(0, { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      ref={btnRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className="group relative px-10 py-5 text-sm tracking-[0.35em] font-bold uppercase text-white overflow-hidden"
      style={{ border: '2px solid rgba(255,255,255,0.7)', x, y }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Hover fill sweep */}
      <motion.span
        className="absolute inset-0 bg-white origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.span
        className="relative z-10 transition-colors duration-200 group-hover:text-[#111c2a]"
      >
        {children}
      </motion.span>
    </motion.button>
  );
}

// ─── Pulsing ring button (for initial state) ──────────────────────────────────
function PulsingBrewButton({ onClick }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer pulse rings */}
      {[0, 0.5, 1].map((delay) => (
        <motion.span
          key={delay}
          className="absolute rounded-full border border-white/30"
          style={{ width: 120, height: 120 }}
          animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
          transition={{ duration: 2, delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <MagneticButton onClick={onClick}>
        BREW IDEAS
      </MagneticButton>
    </div>
  );
}

// ─── Scan-line reveal overlay ─────────────────────────────────────────────────
function ScanReveal({ trigger }) {
  return (
    <motion.div
      className="absolute inset-0 z-40 pointer-events-none"
      style={{
        background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)',
        backgroundSize: '100% 4px',
      }}
      initial={{ opacity: 0 }}
      animate={trigger ? { opacity: [0, 0.6, 0], y: ['-100%', '100%'] } : { opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AboutSection() {
  const [isRevealed, setIsRevealed] = useState(false);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const bgX = useTransform(mouseX, [0, 1], ['-2%', '2%']);
  const bgY = useTransform(mouseY, [0, 1], ['-2%', '2%']);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width);
    mouseY.set((e.clientY - top) / height);
  };

  return (
    <section
      id="about"
      className="relative w-full min-h-[100dvh] min-h-screen overflow-hidden bg-[#0a0c14]"
      onMouseMove={handleMouseMove}
    >
      {/* ── Background image with parallax ───────────────────────────────── */}
      <motion.div
        className="absolute inset-[-4%] z-0"
        style={{ x: bgX, y: bgY }}
      >
        <img
          src="/office-bg.jpg"
          alt="Filter Coffee Co. Office"
          className="w-full h-full object-cover"
        />
        {/* Color temperature: cold before, warm after */}
        <motion.div
          className="absolute inset-0 transition-none"
          animate={{
            background: isRevealed
              ? 'linear-gradient(135deg, rgba(10,12,20,0.70) 0%, rgba(10,12,20,0.40) 55%, rgba(10,12,20,0.05) 100%)'
              : 'rgba(10,12,20,0.88)',
          }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        />
        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)' }}
        />
      </motion.div>

      {/* ── Scan-line sweep on reveal ─────────────────────────────────────── */}
      <ScanReveal trigger={isRevealed} />

      {/* ── Grain texture overlay ─────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
        }}
      />


      {/* ── Foreground Text ───────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center pl-6 pr-12 md:pl-16 md:pr-4 lg:pl-24 lg:pr-12 pointer-events-none">
        <motion.div
          className="max-w-5xl"
          style={{ paddingLeft: '3ch' }}
          variants={containerVariants}
          initial="hidden"
          animate={isRevealed ? 'visible' : 'hidden'}
        >
          {/* Label */}
          <motion.div className="overflow-hidden mb-5" variants={{}}>
            <motion.p
              className="text-[11px] md:text-xs tracking-[0.3em] text-[#5bc0be] uppercase font-bold flex items-center gap-2"
              variants={lineReveal}
            >
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                ✦
              </motion.span>
              Who we are
            </motion.p>
          </motion.div>

          {/* Line 1 */}
          <motion.div className="overflow-hidden" variants={{}}>
            <motion.h2
              className="font-display font-black uppercase text-white leading-[0.95]"
              style={{ fontSize: 'clamp(2.8rem, 7.5vw, 8.5rem)', letterSpacing: '-0.025em' }}
              variants={lineReveal}
            >
              We brew bold
            </motion.h2>
          </motion.div>

          {/* Line 2 */}
          <motion.div className="overflow-hidden" variants={{}}>
            <motion.h2
              className="font-display font-black uppercase leading-[0.95]"
              style={{ fontSize: 'clamp(2.8rem, 7.5vw, 8.5rem)', letterSpacing: '-0.025em' }}
              variants={lineReveal}
            >
              <span className="text-white">ideas. </span>
              <span style={{ color: '#d4a574' }}>You drink</span>
            </motion.h2>
          </motion.div>

          {/* Line 3 */}
          <motion.div className="overflow-hidden mb-7" variants={{}}>
            <motion.h2
              className="font-display font-black uppercase text-white leading-[0.95]"
              style={{ fontSize: 'clamp(2.8rem, 7.5vw, 8.5rem)', letterSpacing: '-0.025em' }}
              variants={lineReveal}
            >
              results.
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg text-white/85 max-w-md leading-[1.75] font-medium mb-7"
          >
            Filter Coffee Co. is a full-service creative marketing agency based in India.
            Since 2014, we've been turning brands into movements — loud, strategic, and impossible to ignore.
          </motion.p>

          {/* Tags */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {['Young', 'Loud', 'Strategic', 'Trend-Led', 'Results-Driven'].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 1.2 + i * 0.08, duration: 0.4 }}
                whileHover={{ backgroundColor: 'white', color: '#111c2a', scale: 1.05 }}
                className="text-[11px] font-bold tracking-wider uppercase px-3 py-1 text-white border border-white/70 cursor-default transition-colors duration-200"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── BREW IDEAS button — always visible, bottom center ────────────── */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        {!isRevealed ? (
          <PulsingBrewButton onClick={() => setIsRevealed(true)} />
        ) : (
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 0.85, opacity: 0.5 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <MagneticButton onClick={() => setIsRevealed(false)}>
              ← RESET
            </MagneticButton>
          </motion.div>
        )}
      </motion.div>

      {/* ── Floating corner sparkles ──────────────────────────────────────── */}
      {[
        { x: '92%', y: '12%', size: 14, delay: 0 },
        { x: '88%', y: '35%', size: 8, delay: 0.4 },
        { x: '95%', y: '55%', size: 10, delay: 0.8 },
      ].map((s, i) => (
        <motion.div
          key={i}
          className="absolute z-10 pointer-events-none text-white/40 font-bold"
          style={{ left: s.x, top: s.y, fontSize: s.size }}
          animate={{ y: [0, -8, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3 + i, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✦
        </motion.div>
      ))}

      {/* ── "01" watermark ────────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-5 left-6 z-20 font-display font-black select-none pointer-events-none"
        style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, color: '#ffffff' }}
        animate={{ opacity: isRevealed ? 0.06 : 0.04 }}
        transition={{ duration: 1 }}
      >
        01
      </motion.div>

      {/* ── Progress line ──────────────────────────────────────────────────── */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] z-20">
        <motion.div
          className="w-full bg-[#5bc0be]"
          initial={{ height: '0%' }}
          animate={{ height: isRevealed ? '100%' : '0%' }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        />
      </div>

      {/* ── Bottom Bar ────────────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-30 flex flex-wrap items-center justify-between px-6 py-3 border-t border-white/10 overflow-hidden"
        style={{ backdropFilter: 'blur(12px)', backgroundColor: 'rgba(0,0,0,0.45)' }}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="flex items-center gap-5 text-white/60">
          {/* Twitter/X */}
          <motion.a href="#" whileHover={{ color: '#ffffff', y: -2 }} className="transition-colors" aria-label="Twitter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </motion.a>
          <motion.a href="#" whileHover={{ color: '#ffffff', y: -2 }} className="transition-colors" aria-label="Website">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </motion.a>
          <motion.a href="#" whileHover={{ color: '#ffffff', y: -2 }} className="transition-colors" aria-label="Contact">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m22 2-7 20-4-9-9-4zm0 0L11 13"/>
            </svg>
          </motion.a>
        </div>
        <nav className="flex items-center gap-6 text-[10px] tracking-[0.18em] font-bold uppercase text-white/50">
          {['About', 'Services', 'Contact →'].map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(' →','')}`}
              className="hover:text-white transition-colors duration-200"
              whileHover={{ letterSpacing: '0.22em' }}
            >
              {link}
            </motion.a>
          ))}
        </nav>
      </motion.div>

    </section>
  );
}
