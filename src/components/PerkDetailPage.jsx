import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';

const PERK_DATA = {
  'real-projects': {
    title: 'REAL\nPROJECTS',
    subtitle: 'WORK THAT MATTERS',
    bgImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1920&auto=format&fit=crop',
    images: [
      { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80', text: 'Strategy Sessions' },
      { src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80', text: 'Client Pitches' },
      { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80', text: 'Team Collaboration' },
      { src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80', text: 'Design Execution' },
      { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80', text: 'Brainstorming' },
      { src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80', text: 'Whiteboarding' },
      { src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80', text: 'Live Campaigns' },
      { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', text: 'Code & Deploy' },
    ]
  },
  'learning-budget': {
    title: 'LEARNING\nBUDGET',
    subtitle: 'INVEST IN YOURSELF',
    bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop',
    images: [
      { src: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=800&q=80', text: 'Library Access' },
      { src: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80', text: 'Workshops' },
      { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80', text: 'Online Courses' },
      { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80', text: 'Conferences' },
      { src: 'https://images.unsplash.com/photo-1503694978374-8a2fa686963a?w=800&q=80', text: 'Skill Building' },
      { src: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=800&q=80', text: 'Masterclasses' },
      { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80', text: 'Certification' },
      { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80', text: 'Mentorship' },
    ]
  },
  'no-bs-culture': {
    title: 'NO BS\nCULTURE',
    subtitle: 'RADICAL CANDOR',
    bgBrightness: 1.0,
    hideOverlay: true,
    bgImage: '/nobsculturebg/filtercoffecoreception.jpeg',
    images: [
      { src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80', text: 'Direct Feedback' },
      { src: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80', text: 'Transparent Meetings' },
      { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', text: 'Open Office' },
      { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', text: 'No Politics' },
      { src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80', text: 'Real Impact' },
      { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80', text: 'Fast Decisions' },
      { src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80', text: 'Ownership' },
      { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80', text: 'Meritocracy' },
    ]
  },
  'flexible-hours': {
    title: 'FLEXIBLE\nHOURS',
    subtitle: 'WORK ON YOUR TERMS',
    bgImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1920&auto=format&fit=crop',
    images: [
      { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', text: 'Night Owls Welcome' },
      { src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', text: 'Remote Friendly' },
      { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80', text: 'Async Comms' },
      { src: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80', text: 'Results Over Hours' },
      { src: 'https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=800&q=80', text: 'Work Anywhere' },
      { src: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80', text: 'Coffee Shops' },
      { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80', text: 'Time Blocks' },
      { src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80', text: 'Deep Work' },
    ]
  },
  'creative-freedom': {
    title: 'CREATIVE\nFREEDOM',
    subtitle: 'NO BOUNDARIES',
    bgImage: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1920&auto=format&fit=crop',
    images: [
      { src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80', text: 'Wild Ideas' },
      { src: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80', text: 'Art Direction' },
      { src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80', text: 'Concept Art' },
      { src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80', text: 'Brand Experiments' },
      { src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80', text: 'Bold Colors' },
      { src: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800&q=80', text: 'No Templates' },
      { src: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&q=80', text: 'Pushing Limits' },
      { src: 'https://images.unsplash.com/photo-1524169358666-79f22534bc6e?w=800&q=80', text: 'Unique Styles' },
    ]
  }
};

export default function PerkDetailPage({ slug }) {
  const data = PERK_DATA[slug] || PERK_DATA['real-projects'];
  const [isScattered, setIsScattered] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const orbitRotation = useMotionValue(0);
  const invertedRotation = useTransform(orbitRotation, r => -r);

  useAnimationFrame((time, delta) => {
    if (isScattered && hoveredIndex === null) {
      orbitRotation.set(orbitRotation.get() + delta * 0.015);
    }
  });

  useEffect(() => {
    // Start scattering animation automatically after a short delay
    const timer = setTimeout(() => {
      setIsScattered(true);
    }, 600);
    return () => clearTimeout(timer);
  }, [slug]);

  const getTargetTransform = (index, total) => {
    const angle = (index / total) * Math.PI * 2;
    const isMobile = window.innerWidth < 768;
    
    // Create a perfect circle bounded by the smallest dimension
    const baseRadius = isMobile ? 120 : Math.min(window.innerWidth, window.innerHeight) * 0.32;
    // Cap the max radius so images don't go off screen
    const radius = Math.min(baseRadius, 300); 
    
    // Add a very small organic variation (15px) so it's not rigidly perfect
    const varyX = radius + (Math.sin(index * 4) * 15);
    const varyY = radius + (Math.cos(index * 3) * 15);
    
    const x = Math.cos(angle) * varyX;
    const y = Math.sin(angle) * varyY;
    
    const rotate = (index % 3 === 0) ? -12 : (index % 2 === 0) ? 8 : -5;
    const scale = (index % 4 === 0) ? 1.3 : (index % 3 === 0) ? 0.8 : 1;

    return { x, y, rotate, scale };
  };

  return (
    <div className="min-h-screen bg-[#111111] overflow-hidden relative pb-20" style={{ paddingTop: 'max(10rem, 20vh)' }}>
      
      {/* Background Image with dark overlay */}
      {data.bgImage && (
        <div className="absolute inset-0 z-0">
          <img 
            src={data.bgImage} 
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: `brightness(${data.bgBrightness ?? 0.25})` }}
          />
        </div>
      )}

      {/* Background ambient gradient — hidden when perk uses full-brightness local image */}
      {!data.hideOverlay && (
        <div className="absolute inset-0 opacity-40 pointer-events-none z-0 mix-blend-overlay" 
             style={{ background: 'radial-gradient(circle at center, #D8125B 0%, transparent 70%)' }} />
      )}

      {/* Centered text block — always sits dead center, above images */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-40 pointer-events-none px-6">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-[#eef5f6] text-[3.5rem] md:text-[6rem] lg:text-[7rem] leading-[0.9] tracking-tighter text-center drop-shadow-2xl"
        >
          {data.title.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-[#eef5f6]/80 text-xs md:text-base tracking-[0.3em] mt-5 uppercase"
        >
          {data.subtitle}
        </motion.p>
      </div>

      <motion.div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ rotate: orbitRotation }}
      >
        {data.images.map((img, i) => {
          const target = getTargetTransform(i, data.images.length);
          
          const isMobile = window.innerWidth < 768;
          const totalWidth = isMobile ? window.innerWidth * 0.8 : 700;
          const startX = -totalWidth/2 + (totalWidth / (data.images.length - 1)) * i;
          
          const isHovered = hoveredIndex === i;
          
          return (
            <motion.div
              key={i}
              className="absolute pointer-events-auto"
              style={{
                zIndex: isHovered ? 50 : 30,
              }}
              initial={{ 
                x: startX, 
                y: 0, 
                opacity: 0
              }}
              animate={isScattered ? {
                x: target.x,
                y: target.y,
                opacity: 1
              } : {
                x: startX,
                y: 0,
                opacity: 1
              }}
              transition={{
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1],
                delay: isScattered ? i * 0.05 : i * 0.1,
              }}
              onMouseEnter={() => setIsScattered(true) || setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div style={{ rotate: invertedRotation }}>
                <motion.div
                  className="w-20 h-20 md:w-32 md:h-32 lg:w-40 lg:h-40 shadow-2xl cursor-pointer group"
                  animate={{
                    scale: isHovered ? target.scale * 1.4 : target.scale,
                    rotate: isHovered ? 0 : target.rotate,
                    y: isHovered ? -20 : 0
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-full h-full overflow-hidden border-2 border-white/10 relative shadow-[0_8px_30px_rgba(0,0,0,0.5)] bg-[#1e293b]">
                    <img 
                      src={img.src} 
                      alt=""
                      className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'grayscale-0 scale-110' : 'grayscale-[40%] scale-100'}`}
                      onError={(e) => { e.currentTarget.closest('.absolute.pointer-events-auto').style.display = 'none'; }}
                    />
                    
                    <AnimatePresence>
                      {isHovered && isScattered && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 backdrop-blur-[2px]"
                        >
                          <p className="text-white font-display font-bold uppercase tracking-widest text-[10px] md:text-xs text-center drop-shadow-md">
                            {img.text}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
      
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => window.__navigateTo('careers')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 font-display font-bold text-white/70 uppercase tracking-widest text-xs md:text-sm hover:text-[#D8125B] transition-colors z-50 flex items-center gap-2 pointer-events-auto"
        data-cursor="hover"
      >
        <span>←</span> BACK TO CAREERS
      </motion.button>
    </div>
  );
}
