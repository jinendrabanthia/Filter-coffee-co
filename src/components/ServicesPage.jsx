import { useState } from 'react';
import Services3DGallery from './Services3DGallery';
import ServicesMarquee from './ServicesMarquee';

const services = [
  {
    id: '01',
    title: 'Digital Marketing',
    bg: '#0891b2',
    text: '#eef5f6',
  },
  {
    id: '02',
    title: 'Social Media',
    bg: '#dce7e9',
    text: '#1e293b',
  },
  {
    id: '03',
    title: 'Production',
    bg: '#0ea5e9',
    text: '#eef5f6',
  },
  {
    id: '04',
    title: 'Influencer Marketing',
    bg: '#c5d8da',
    text: '#0ea5e9',
  },
  {
    id: '05',
    title: 'Content',
    bg: '#1e293b',
    text: '#eef5f6',
  },
  {
    id: '06',
    title: 'Ads',
    bg: '#0891b2',
    text: '#eef5f6',
  },
  {
    id: '07',
    title: 'Creative',
    bg: '#dce7e9',
    text: '#1e293b',
  },
  {
    id: '08',
    title: 'Events',
    bg: '#1e293b',
    text: '#eef5f6',
  },
  {
    id: '09',
    title: 'PR',
    bg: '#c5d8da',
    text: '#0ea5e9',
  },
];

export default function ServicesPage() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(null);

  return (
    <main className="relative w-full h-screen overflow-hidden" style={{ backgroundColor: '#080808' }}>
      {/* Editorial / Technical HUD Metadata (Left) */}
      <div className="absolute top-10 left-10 md:top-12 md:left-12 z-20 pointer-events-none select-none flex flex-col gap-4 font-mono text-xs opacity-60 text-white tracking-widest uppercase">
        <div>
          <p>Filter Coffee Co.</p>
          <p>Creative Agency</p>
        </div>
        <div className="mt-8">
          <p>Issue N°003 / Coll. 2026</p>
          <p>Ref. SRV-032026-R02</p>
        </div>
      </div>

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
          SV
        </h1>
      </div>

      {/* Central 3D Rubik's Cube */}
      <Services3DGallery />

      {/* Right Side Vertical Marquee */}
      <ServicesMarquee 
        services={services}
        activeServiceIndex={activeServiceIndex} 
        setActiveServiceIndex={setActiveServiceIndex}
      />
      
      {/* Overlay subtle grain to complete the look */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-20 mix-blend-overlay" style={{ background: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
    </main>
  );
}
