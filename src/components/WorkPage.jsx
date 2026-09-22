import { motion } from 'framer-motion';

const placeholders = [
  { id: 1, ratio: '4/3', rotate: 1.5, label: 'Brand Campaign', tag: 'Digital Marketing', span: 'md:col-span-2', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80' },
  { id: 2, ratio: '1/1', rotate: -1, label: 'Social Content', tag: 'Social Media', span: '', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80' },
  { id: 3, ratio: '9/16', rotate: 2, label: 'Reels Production', tag: 'Production', span: '', image: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=800&q=80' },
  { id: 4, ratio: '16/9', rotate: -0.5, label: 'Influencer Collab', tag: 'Influencer Marketing', span: 'md:col-span-2', image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80' },
  { id: 5, ratio: '1/1', rotate: 1, label: 'Event Coverage', tag: 'Events', span: '', image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&q=80' },
  { id: 6, ratio: '4/3', rotate: -1.5, label: 'Ad Creative', tag: 'Ads', span: '', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
  { id: 7, ratio: '3/4', rotate: 2.5, label: 'PR Launch', tag: 'PR', span: '', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?w=800&q=80' },
  { id: 8, ratio: '1/1', rotate: -2, label: 'Content Series', tag: 'Content', span: '', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80' },
];

function PlaceholderBlock({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotate: item.rotate * 2 }}
      whileInView={{ opacity: 1, scale: 1, rotate: item.rotate }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 10 }}
      className={`placeholder-block relative overflow-hidden group ${item.span}`}
      style={{ aspectRatio: item.ratio }}
      data-cursor="hover"
    >
      {/* Background Image */}
      <img 
        src={item.image} 
        alt={item.label} 
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-300"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

      {/* Corner label */}
      <div
        className="absolute top-3 left-3 font-display font-bold text-[10px] tracking-widest uppercase z-10 bg-black/60 px-2 py-1 rounded"
        style={{ color: '#fff' }}
      >
        {item.tag}
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center gap-3 text-center px-6 relative z-10">
        <p
          className="font-display font-black text-xl md:text-2xl tracking-wider uppercase text-white shadow-sm"
        >
          {item.label}
        </p>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 z-10"
        style={{ background: 'var(--accent-primary)' }}
      />
    </motion.div>
  );
}

export default function WorkPage() {
  return (
    <main style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Hero Banner */}
      <section className="relative pb-20 md:pb-28 overflow-hidden" style={{ backgroundColor: '#1e293b', paddingTop: 'max(15rem, 30vh)' }}>
        {/* Background text */}
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden" aria-hidden="true">
          <span
            className="font-display font-black whitespace-nowrap"
            style={{ fontSize: '22vw', letterSpacing: '-0.05em', color: 'rgba(8,145,178,0.05)' }}
          >
            WORK
          </span>
        </div>

        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="tracked-out mb-6"
            style={{ color: '#475569' }}
          >
            ✦ Selected Work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-black uppercase leading-none mb-8"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 8rem)', letterSpacing: '-0.03em', color: '#eef5f6' }}
          >
            Our{' '}
            <span style={{ WebkitTextStroke: '2px #D8125B', color: 'transparent' }}>Work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-lg md:text-xl max-w-2xl leading-relaxed"
            style={{ color: '#dce7e9', paddingLeft: '3ch' }}
          >
            Real projects. Real results. Coming to this space very soon —
            follow us to stay updated on our latest campaigns and creative work.
          </motion.p>
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #D8125B, transparent)' }} />
      </section>

      {/* Work Grid */}
      <section className="relative py-20 md:py-32 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div
            className="work-grid grid gap-3 md:gap-4"
            style={{
              gridTemplateColumns: 'repeat(1, 1fr)',
              gridAutoRows: 'auto',
            }}
          >
            {/* Responsive grid via media queries */}
            <style>{`
              @media (min-width: 768px) {
                .work-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (min-width: 1024px) {
                .work-grid { grid-template-columns: repeat(4, 1fr) !important; }
              }
            `}</style>
            {placeholders.map((item, i) => (
              <PlaceholderBlock key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Instagram CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <a
              href="https://www.instagram.com/filtercoffeeco/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-display font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300"
              style={{
                color: 'var(--accent-primary)',
                border: '1px solid rgba(8,145,178,0.35)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'var(--accent-primary)';
                e.currentTarget.style.color = 'var(--bg-base)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--accent-primary)';
              }}
              data-cursor="hover"
            >
              <span>See More on Instagram</span>
              <span>↗</span>
            </a>
          </motion.div>
        </div>

        {/* Floating label */}
        <div
          className="absolute left-0 bottom-12 font-display font-black select-none pointer-events-none"
          style={{ fontSize: '18vw', lineHeight: 1, letterSpacing: '-0.05em', opacity: 0.25, color: 'var(--bg-surface)' }}
        >
          WORK
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 py-20 md:py-28 text-center" style={{ backgroundColor: 'var(--bg-base)' }}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 4rem)', letterSpacing: '-0.03em', color: 'var(--text-primary)', textAlign: 'center' }}
          >
            Like What You{' '}
            <span style={{ color: 'var(--accent-primary)' }}>See</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="font-body text-base md:text-lg mb-10 text-center"
            style={{ color: 'var(--text-muted)', maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}
          >
            Let's make your brand the next case study. We're ready when you are.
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
              <span>Start a Project</span>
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
