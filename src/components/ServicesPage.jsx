import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    id: '01',
    title: 'Digital Marketing',
    desc: 'Full-funnel campaigns that actually convert. No fluff.',
    details: 'We build comprehensive digital strategies spanning SEO, SEM, email marketing, and marketing automation. Every touchpoint is optimized for conversion, every metric tracked for continuous improvement.',
    bg: '#0891b2',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '02',
    title: 'Social Media',
    desc: 'Content that stops thumbs. Growth that compounds.',
    details: 'Platform-native content strategies for Instagram, LinkedIn, Twitter, and beyond. Community management, growth hacking, and analytics that actually inform decisions.',
    bg: '#dce7e9',
    text: '#1e293b',
    accent: '#0891b2',
  },
  {
    id: '03',
    title: 'Production',
    desc: 'Shoots, reels, campaigns. Premium quality, on budget.',
    details: 'End-to-end video production from concept to final cut. Brand films, product shoots, behind-the-scenes content, and social-first video that performs.',
    bg: '#0ea5e9',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '04',
    title: 'Influencer Marketing',
    desc: 'Right voices. Real audiences. Authentic reach.',
    details: 'Strategic influencer partnerships that go beyond follower counts. We match brands with voices that genuinely resonate, manage campaigns end-to-end, and measure real impact.',
    bg: '#c5d8da',
    text: '#0ea5e9',
    accent: '#1e293b',
  },
  {
    id: '05',
    title: 'Content',
    desc: 'Copy that bites. Visuals that slap. Stories that sell.',
    details: 'From blog posts to brand manifestos, social copy to website content. Every word is crafted to connect, convert, and build lasting brand equity.',
    bg: '#1e293b',
    text: '#eef5f6',
    accent: '#0891b2',
  },
  {
    id: '06',
    title: 'Ads',
    desc: 'Meta. Google. YouTube. Every rupee working overtime.',
    details: 'Performance-driven paid media across all major platforms. A/B testing, audience segmentation, retargeting funnels, and transparent reporting that shows real ROI.',
    bg: '#0891b2',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '07',
    title: 'Creative',
    desc: 'Branding, design, identity. Loud and unforgettable.',
    details: 'Brand identity systems, visual design, packaging, pitch decks, and creative direction. We build brands that look as good as they perform.',
    bg: '#dce7e9',
    text: '#1e293b',
    accent: '#0ea5e9',
  },
  {
    id: '08',
    title: 'Events',
    desc: 'IRL experiences that live on in timelines for weeks.',
    details: 'Launch events, brand activations, pop-ups, and experiential marketing. From concept and logistics to coverage and amplification — we handle it all.',
    bg: '#1e293b',
    text: '#eef5f6',
    accent: '#eef5f6',
  },
  {
    id: '09',
    title: 'PR',
    desc: 'Press that sticks. Narratives that spread. Clout that lasts.',
    details: 'Media relations, press kits, crisis communication, and thought leadership positioning. We craft narratives that earn coverage and build credibility.',
    bg: '#c5d8da',
    text: '#0ea5e9',
    accent: '#1e293b',
  },
];

function ServiceDetailCard({ service, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const y = -(e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    setTilt({ x: x * 6, y: y * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -1 : 0.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        backgroundColor: service.bg,
        color: service.text,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease',
      }}
      className="relative p-8 md:p-10 overflow-hidden group cursor-none"
      data-cursor="hover"
    >
      {/* Number watermark */}
      <div
        className="absolute top-4 right-5 font-display font-black opacity-10 select-none pointer-events-none"
        style={{ fontSize: '6rem', color: service.accent, lineHeight: 1 }}
      >
        {service.id}
      </div>

      {/* Circle accent */}
      <div
        className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-15"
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
        <p className="font-body text-sm md:text-base leading-relaxed opacity-80 mb-3">
          {service.desc}
        </p>

        {/* Expanded detail on hover */}
        <motion.p
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="font-body text-sm leading-relaxed opacity-70 overflow-hidden"
        >
          {service.details}
        </motion.p>

        {/* Arrow on hover */}
        <div
          className="mt-6 inline-flex items-center gap-2 font-display font-bold text-xs tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ color: service.accent }}
        >
          Learn More <span>→</span>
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

export default function ServicesPage() {
  return (
    <main style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden" style={{ backgroundColor: '#1e293b' }}>
        {/* Background text */}
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden" aria-hidden="true">
          <span
            className="font-display font-black whitespace-nowrap"
            style={{ fontSize: '20vw', letterSpacing: '-0.05em', color: 'rgba(8,145,178,0.06)' }}
          >
            SERVICES
          </span>
        </div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="tracked-out mb-6"
            style={{ color: '#475569' }}
          >
            ✦ What We Do
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black uppercase leading-none mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 8rem)', letterSpacing: '-0.03em', color: '#eef5f6' }}
          >
            Our{' '}
            <span style={{ color: '#0891b2' }}>Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-lg md:text-xl max-w-2xl leading-relaxed"
            style={{ color: '#dce7e9' }}
          >
            Nine specialisms. One relentless pursuit — making your brand impossible to ignore.
            From strategy to execution, we handle every layer of your brand's growth.
          </motion.p>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #0891b2, transparent)' }} />
      </section>

      {/* Services Grid */}
      <section className="relative py-20 md:py-32 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div
          className="max-w-[1600px] mx-auto px-6 md:px-12"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1px',
            background: 'var(--bg-surface)',
          }}
        >
          {services.map((service, i) => (
            <ServiceDetailCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 text-center" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 4rem)', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}
          >
            Ready to{' '}
            <span style={{ color: 'var(--accent-primary)' }}>Get Started</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="font-body text-base md:text-lg mb-10 max-w-lg mx-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            Let's find the right mix of services for your brand. No cookie-cutter solutions here.
          </motion.p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#/contact"
              onClick={(e) => { e.preventDefault(); window.__navigateTo?.('contact'); }}
              className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-base)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; }}
              data-cursor="hover"
            >
              <span>Get In Touch</span>
              <span>→</span>
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.__navigateTo?.('home'); }}
              className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300"
              style={{ color: 'var(--accent-primary)', border: '1px solid rgba(8,145,178,0.35)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; e.currentTarget.style.color = 'var(--bg-base)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--accent-primary)'; }}
              data-cursor="hover"
            >
              <span>← Back Home</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
