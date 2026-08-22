const services = [
  'Digital Marketing',
  'Social Media',
  'Production',
  'Influencer Marketing',
  'Content',
  'Ads',
  'Creative',
  'Events',
  'PR',
];

const marqueeText = services.join('  ✦  ') + '  ✦  ';

export default function MarqueeStrip() {
  // Duplicate for seamless loop
  const text = marqueeText + marqueeText;

  return (
    <div className="relative overflow-hidden bg-[#FFD000] py-5 -rotate-1 my-0 z-10">
      <div className="flex whitespace-nowrap">
        <div className="marquee-track">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="inline-block font-display font-black text-[#0A0A0A] uppercase tracking-wider"
              style={{ fontSize: 'clamp(1.2rem, 3vw, 2.5rem)', padding: '0 2rem' }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
