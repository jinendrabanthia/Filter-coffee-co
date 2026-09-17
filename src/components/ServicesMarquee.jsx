import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function ServicesMarquee({ services, activeServiceIndex, onServiceClick }) {
  return (
    <div className="absolute right-0 top-0 w-[180px] md:w-[300px] lg:w-[400px] h-full overflow-hidden flex flex-col justify-center items-end z-10 pointer-events-auto">
      <ul className="flex flex-col items-end pr-8 md:pr-12 m-0 p-0">
        {services.map((service, i) => (
          <li 
            key={service.id}
            className="py-4 md:py-6 cursor-pointer"
            onClick={() => onServiceClick(i)}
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
