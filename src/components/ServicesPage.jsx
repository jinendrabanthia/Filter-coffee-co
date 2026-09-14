import { useState, useRef, useEffect } from 'react';
import Services3DGallery from './Services3DGallery';
import ServicesMarquee from './ServicesMarquee';

const services = [
  { id: '01', title: 'Digital Marketing', face: 'Front', bg: '#0891b2', text: '#eef5f6' },
  { id: '02', title: 'Social Media', face: 'Back', bg: '#dce7e9', text: '#1e293b' },
  { id: '03', title: 'Production', face: 'Right', bg: '#0ea5e9', text: '#eef5f6' },
  { id: '04', title: 'Influencer', face: 'Left', bg: '#c5d8da', text: '#0ea5e9' },
  { id: '05', title: 'Content', face: 'Top', bg: '#1e293b', text: '#eef5f6' },
  { id: '06', title: 'Ads', face: 'Bottom', bg: '#0891b2', text: '#eef5f6' },
];

export default function ServicesPage() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(null);
  const [targetFace, setTargetFace] = useState(null);
  const timeoutRef = useRef(null);

  const handleServiceClick = (serviceIndex) => {
    setActiveServiceIndex(serviceIndex);
    setTargetFace(services[serviceIndex].face);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveServiceIndex(null);
      setTargetFace(null);
    }, 4000); // Resume continuous rotation after 4 seconds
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
      <div className="absolute bottom-10 left-10 z-0 pointer-events-none select-none mix-blend-screen opacity-90">
        <h1 
          className="font-display font-black leading-none m-0" 
          style={{ 
            fontSize: 'clamp(8rem, 30vw, 35rem)', 
            color: '#FF3B00', 
            letterSpacing: '-0.05em' 
          }}
        >
          FCC
        </h1>
      </div>

      {/* Central 3D Rubik's Cube */}
      <Services3DGallery targetFace={targetFace} servicesData={services} />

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
