import { motion } from 'framer-motion';

// Placeholder blocks with mixed aspect ratios and slight rotations for collage feel
const placeholders = [
  { id: 1, ratio: '4/3', rotate: 1.5, label: 'Brand Campaign', tag: 'Digital Marketing', span: 'col-span-2' },
  { id: 2, ratio: '1/1', rotate: -1, label: 'Social Content', tag: 'Social Media', span: '' },
  { id: 3, ratio: '9/16', rotate: 2, label: 'Reels Production', tag: 'Production', span: '' },
  { id: 4, ratio: '16/9', rotate: -0.5, label: 'Influencer Collab', tag: 'Influencer Marketing', span: 'col-span-2' },
  { id: 5, ratio: '1/1', rotate: 1, label: 'Event Coverage', tag: 'Events', span: '' },
  { id: 6, ratio: '4/3', rotate: -1.5, label: 'Ad Creative', tag: 'Ads', span: '' },
  { id: 7, ratio: '3/4', rotate: 2.5, label: 'PR Launch', tag: 'PR', span: '' },
  { id: 8, ratio: '1/1', rotate: -2, label: 'Content Series', tag: 'Content', span: '' },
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
      {/* Corner label */}
      <div
        className="absolute top-3 left-3 font-display font-bold text-[10px] tracking-widest uppercase z-10"
        style={{ color: 'rgba(255,122,69,0.6)' }}
      >
        {item.tag}
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center gap-3 text-center px-6">
        {/* Icon */}
        <div
          className="w-12 h-12 flex items-center justify-center mb-2"
          style={{ border: '1px solid rgba(255,122,69,0.25)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,122,69,0.35)" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
        <p
          className="font-display font-bold text-xs tracking-widest uppercase"
          style={{ color: 'rgba(242,237,232,0.35)' }}
        >
          {item.label}
        </p>
        <p
          className="font-body text-[10px] uppercase tracking-wider"
          style={{ color: 'rgba(136,136,128,0.6)' }}
        >
          [ Project Coming Soon ]
        </p>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(255,122,69,0.25), transparent)' }}
      />
    </motion.div>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="relative py-24 md:py-40 overflow-hidden" style={{ backgroundColor: 'var(--bg-base)' }}>
      <div className="max-w-[1600px] mx-auto pl-8 pr-4 md:pl-12 md:pr-20 lg:pl-20 lg:pr-32">
        {/* Section header */}
        <div className="mb-16 flex items-end justify-between flex-wrap gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="tracked-out mb-4"
              style={{ color: 'var(--text-muted)' }}
            >
              ✦ Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="headline-xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Our{' '}
              <span style={{ WebkitTextStroke: '2px var(--accent-primary)', color: 'transparent' }}>
                Work
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="font-body text-sm max-w-xs"
            style={{ color: 'var(--text-muted)', paddingLeft: '3ch' }}
          >
            Real projects. Real results. Coming to this space very soon — follow us to stay updated.
          </motion.p>
        </div>

        {/* Collage grid */}
        <div
          className="grid gap-3 md:gap-4"
          style={{
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridAutoRows: 'auto',
          }}
        >
          {placeholders.map((item, i) => (
            <PlaceholderBlock key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* CTA below grid */}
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
              border: '1px solid rgba(255,122,69,0.35)',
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

      {/* Floating oversized label */}
      <div
        className="absolute left-0 bottom-12 font-display font-black select-none pointer-events-none"
        style={{ fontSize: '18vw', lineHeight: 1, letterSpacing: '-0.05em', opacity: 0.25, color: 'var(--bg-surface)' }}
      >
        WORK
      </div>
    </section>
  );
}
