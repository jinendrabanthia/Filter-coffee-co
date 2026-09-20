import { useState, useRef, useEffect } from 'react';
import Services3DGallery from './Services3DGallery';
import ServicesMarquee from './ServicesMarquee';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return isMobile;
}

const services = [
  { id: '01', title: 'Digital Marketing', face: 'Front', bg: '#D8125B', text: '#eef5f6', slug: 'digital-marketing' },
  { id: '02', title: 'Social Media', face: 'Back', bg: '#dce7e9', text: '#1e293b', slug: 'social-media' },
  { id: '03', title: 'Production', face: 'Right', bg: '#F23F7E', text: '#eef5f6', slug: 'production' },
  { id: '04', title: 'Influencer', face: 'Left', bg: '#c5d8da', text: '#F23F7E', slug: 'influencer' },
  { id: '05', title: 'Content', face: 'Top', bg: '#1e293b', text: '#eef5f6', slug: 'content' },
  { id: '06', title: 'Ads', face: 'Bottom', bg: '#D8125B', text: '#eef5f6', slug: 'ads' },
];

export default function ServicesPage() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(null);
  const [targetFace, setTargetFace] = useState(null);
  const timeoutRef = useRef(null);
  const isMobile = useIsMobile();

  const handleServiceClick = (serviceIndex) => {
    setActiveServiceIndex(serviceIndex);
    setTargetFace(services[serviceIndex].face);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveServiceIndex(null);
      setTargetFace(null);
    }, 5000); // Resume continuous rotation after 5 seconds
  };

  const handleCubeClick = () => {
    if (activeServiceIndex !== null) {
      const slug = services[activeServiceIndex].slug;
      if (window.__navigateTo) {
        window.__navigateTo(`service-${slug}`);
      }
    }
  };

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden" style={{ backgroundColor: '#080808' }}>

      {/* Rulers / Dimension Grid Aesthetic */}
      <div className="absolute top-0 left-0 w-full h-8 border-b border-white/10 z-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-8 h-full border-r border-white/10 z-10 pointer-events-none" />

      {/* Giant Typography Background */}
      <div className="absolute bottom-10 left-10 z-20 pointer-events-none select-none mix-blend-screen opacity-90 md:opacity-100">
        <h1 
          className="font-display font-black leading-none m-0" 
          style={{ 
            fontSize: isMobile ? 'clamp(5rem, 18vw, 8rem)' : 'clamp(8rem, 28vw, 32rem)', 
            color: '#FF3B00', 
            letterSpacing: '-0.05em',
            lineHeight: 0.85,
          }}
        >
          FCC
        </h1>
      </div>

      {/* Central 3D Rubik's Cube */}
      <Services3DGallery 
        targetFace={targetFace} 
        servicesData={services} 
        onCubeClick={handleCubeClick} 
        isMobile={isMobile}
      />

      {/* Right Side Vertical Menu */}
      <ServicesMarquee 
        services={services}
        activeServiceIndex={activeServiceIndex} 
        onServiceClick={handleServiceClick}
      />
      
      {/* Overlay subtle grain to complete the look */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-20 mix-blend-overlay" style={{ background: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
    </main>
  );
}
