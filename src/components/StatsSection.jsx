import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 8700, suffix: '+', label: 'Instagram Followers', prefix: '' },
  { value: 13300, suffix: '+', label: 'LinkedIn Followers', prefix: '' },
  { value: 100, suffix: '+', label: 'Brands Amplified', prefix: '' },
  { value: 12, suffix: ' Yrs', label: 'In the Game', prefix: '' },
];

function AnimatedCounter({ target, suffix, prefix, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  const formatted = count >= 1000 ? (count / 1000).toFixed(count >= 10000 ? 1 : 1) + 'K' : count;

  return (
    <span ref={ref}>
      {prefix}{formatted}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);

  return (
    <section ref={ref} id="stats" className="relative bg-[#0A0A0A] py-24 md:py-40 overflow-hidden">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD000] to-transparent" />

      {/* Background text watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black text-[#1C1C1C] whitespace-nowrap"
          style={{ fontSize: '22vw', letterSpacing: '-0.05em', opacity: 0.5 }}
        >
          SINCE '14
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        {/* Headline */}
        <div className="mb-20 md:mb-28 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="tracked-out text-[#888880] mb-6"
          >
            ✦ By the Numbers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="font-display font-black text-[#F7F4E3] uppercase leading-none"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 6rem)', letterSpacing: '-0.03em' }}
          >
            Making Brands{' '}
            <span className="text-[#FFD000]">Louder</span>
            <br />
            Since 2014
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1C1C1C]">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              viewport={{ once: true }}
              className="bg-[#0A0A0A] px-8 py-12 flex flex-col gap-3 group hover:bg-[#FFD000] transition-colors duration-500"
              data-cursor="hover"
            >
              <div
                className="font-display font-black text-[#FFD000] group-hover:text-[#0A0A0A] transition-colors duration-500"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 5rem)', lineHeight: 1, letterSpacing: '-0.04em' }}
              >
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </div>
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-[#888880] group-hover:text-[#0A0A0A]/70 transition-colors duration-500">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="font-body text-[#888880] text-base md:text-lg">
            Trusted by startups, established brands, and everyone in between.{' '}
            <span className="text-[#FFD000] font-semibold">Aam you one of them?</span>
          </p>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD000] to-transparent" />
    </section>
  );
}
