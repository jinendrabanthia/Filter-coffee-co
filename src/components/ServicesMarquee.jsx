import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function ServicesMarquee({ services, activeServiceIndex, setActiveServiceIndex }) {
  const listRef1 = useRef(null);
  const listRef2 = useRef(null);

  useEffect(() => {
    // Infinite continuous vertical scrolling
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });
    
    // Animate both lists upwards
    tl.to([listRef1.current, listRef2.current], {
      yPercent: -100,
      duration: 20, // Adjust speed here
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="absolute right-0 top-0 w-[300px] md:w-[400px] h-full overflow-hidden flex flex-col justify-start items-end z-10 pointer-events-auto">
      {/* List 1 */}
      <ul ref={listRef1} className="flex flex-col items-end pr-8 md:pr-12 m-0 p-0 will-change-transform">
        {services.map((service, i) => (
          <li 
            key={`l1-${service.id}`}
            className="py-4 md:py-6 cursor-none"
            data-cursor="hover"
            onMouseEnter={() => setActiveServiceIndex(i)}
            onMouseLeave={() => setActiveServiceIndex(null)}
          >
            <span 
              className="font-display font-black text-right block uppercase leading-none transition-colors duration-300"
              style={{ 
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
                letterSpacing: '-0.02em',
                color: activeServiceIndex === i ? '#FF3B00' : 'rgba(255,255,255,0.4)',
                WebkitTextStroke: activeServiceIndex === i ? 'none' : '1px rgba(255,255,255,0.1)',
                textShadow: activeServiceIndex === i ? '0 0 20px rgba(255, 59, 0, 0.4)' : 'none'
              }}
            >
              {service.title}
            </span>
          </li>
        ))}
      </ul>
      {/* List 2 (Clone for infinite scrolling) */}
      <ul ref={listRef2} className="flex flex-col items-end pr-8 md:pr-12 m-0 p-0 will-change-transform">
        {services.map((service, i) => (
          <li 
            key={`l2-${service.id}`}
            className="py-4 md:py-6 cursor-none"
            data-cursor="hover"
            onMouseEnter={() => setActiveServiceIndex(i)}
            onMouseLeave={() => setActiveServiceIndex(null)}
          >
            <span 
              className="font-display font-black text-right block uppercase leading-none transition-colors duration-300"
              style={{ 
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
                letterSpacing: '-0.02em',
                color: activeServiceIndex === i ? '#FF3B00' : 'rgba(255,255,255,0.4)',
                WebkitTextStroke: activeServiceIndex === i ? 'none' : '1px rgba(255,255,255,0.1)',
                textShadow: activeServiceIndex === i ? '0 0 20px rgba(255, 59, 0, 0.4)' : 'none'
              }}
            >
              {service.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
