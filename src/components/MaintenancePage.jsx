import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function GrainOverlay() {
  return (
    <svg
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.04]"
      style={{ width: '100%', height: '100%' }}
    >
      <filter id="mg">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#mg)" />
    </svg>
  );
}

function AnimatedDots() {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: '#D8125B' }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

export default function MaintenancePage() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <GrainOverlay />

      {/* Background large text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <span
          className="font-display font-black uppercase text-white"
          style={{
            fontSize: 'clamp(8rem, 25vw, 22rem)',
            letterSpacing: '-0.06em',
            opacity: 0.03,
            lineHeight: 1,
          }}
        >
          FCC
        </span>
      </div>

      {/* Glow blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(216,18,91,0.12) 0%, transparent 70%)' }} />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(242,63,126,0.08) 0%, transparent 70%)' }} />

      {/* Horizontal rule top */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        className="w-full h-px origin-left"
        style={{ backgroundColor: '#D8125B', zIndex: 10 }}
      />

      {/* Nav bar */}
      <div className="relative z-10 flex items-center justify-between px-8 md:px-16 py-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex items-center gap-3"
        >
          <div className="w-9 h-9 flex items-center justify-center" style={{ backgroundColor: '#D8125B' }}>
            <span className="font-display font-black text-xs text-white leading-none">FCC</span>
          </div>
          <span className="font-display font-bold text-sm uppercase tracking-widest text-white">
            Filter Coffee Co.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-display font-bold text-xs tracking-[0.3em] uppercase"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          {timeStr}
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 md:px-16 text-center py-20">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="inline-flex items-center gap-3 mb-12 px-5 py-2.5"
          style={{ border: '1px solid rgba(216,18,91,0.3)', backgroundColor: 'rgba(216,18,91,0.06)' }}
        >
          <AnimatedDots />
          <span
            className="font-display font-bold text-[11px] tracking-[0.35em] uppercase"
            style={{ color: '#D8125B' }}
          >
            Site Under Maintenance
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.55, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black uppercase text-white leading-none"
            style={{ fontSize: 'clamp(3rem, 10vw, 9rem)', letterSpacing: '-0.04em' }}
          >
            We'll Be
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.68, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black uppercase leading-none"
            style={{
              fontSize: 'clamp(3rem, 10vw, 9rem)',
              letterSpacing: '-0.04em',
              color: 'transparent',
              WebkitTextStroke: '2px #D8125B',
            }}
          >
            Back Soon.
          </motion.h1>
        </div>

        {/* Body copy */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-body text-base md:text-lg max-w-md leading-relaxed mb-12"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          We're brewing something better behind the scenes. Our team is performing scheduled maintenance to improve your experience. Check back in a bit.
        </motion.p>

        {/* Contact CTA */}
        <motion.a
          href="https://wa.me/919820710033?text=Hi%20Filter%20Coffee%20Co.!"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300"
          style={{ backgroundColor: '#D8125B', color: '#fff' }}
          whileHover={{ backgroundColor: '#F23F7E', gap: '1.25rem' }}
          data-cursor="hover"
        >
          <span>Reach Us on WhatsApp</span>
          <span>→</span>
        </motion.a>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10">
        <div
          className="py-3 overflow-hidden"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap"
          >
            {[...Array(8)].map((_, i) => (
              <span
                key={i}
                className="inline-block font-display font-black uppercase text-xs tracking-[0.3em] mx-10"
                style={{ color: 'rgba(255,255,255,0.12)' }}
              >
                FILTER COFFEE CO. ✦ MAKING BRANDS LOUDER ✦ EST. 2014 ✦ ARE YOU IN? ✦
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="w-full h-px origin-right"
        style={{ backgroundColor: 'rgba(216,18,91,0.4)' }}
      />
    </div>
  );
}
