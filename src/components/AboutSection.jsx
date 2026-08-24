import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';

function BlobShape() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshDistortMaterial
          color="#0891b2"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.3}
          opacity={0.14}
          transparent
        />
      </mesh>
    </Float>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section
      ref={ref}
      id="about"
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ backgroundColor: '#1e293b' }}
    >
      {/* 3D Blob background */}
      <div className="absolute right-0 top-0 bottom-0 w-[50%] opacity-40 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={1} />
          <BlobShape />
        </Canvas>
      </div>

      {/* Decorative oversized number */}
      <div
        className="absolute right-8 bottom-8 font-display font-black select-none pointer-events-none"
        style={{ fontSize: 'clamp(8rem, 25vw, 20rem)', lineHeight: 1, color: '#eef5f6', opacity: 0.05 }}
      >
        01
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-32 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-3xl"
        >
          {/* Label */}
          <motion.p variants={itemVariants} className="tracked-out mb-8" style={{ color: '#475569' }}>
            ✦ Who We Are
          </motion.p>

          {/* Main headline */}
          <motion.h2
            variants={itemVariants}
            className="font-display font-black uppercase leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 8rem)', letterSpacing: '-0.03em', color: '#eef5f6' }}
          >
            We Brew{' '}
            <span className="relative inline-block">
              Bold
              <span
                className="absolute left-0 right-0 -z-10"
                style={{ bottom: '8%', height: '0.65em', backgroundColor: '#0891b2', opacity: 0.7 }}
              />
            </span>
            <br />
            Ideas.{' '}
            <span
              style={{
                WebkitTextStroke: '3px #eef5f6',
                color: 'transparent',
              }}
            >
              You Drink
            </span>
            <br />
            Results.
          </motion.h2>

          {/* Body copy */}
          <motion.p
            variants={itemVariants}
            className="font-body text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
            style={{ color: '#dce7e9' }}
          >
            Filter Coffee Co. is a full-service creative marketing agency based in India.
            Since 2014, we've been turning brands into movements — loud, strategic, and impossible to ignore.
          </motion.p>

          {/* Tags */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            {['Young', 'Loud', 'Strategic', 'Trend-Led', 'Results-Driven'].map((tag) => (
              <span
                key={tag}
                className="font-display font-bold text-xs tracking-wider uppercase px-4 py-2 transition-colors duration-300"
                style={{ border: '1px solid #eef5f6', color: '#eef5f6' }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#eef5f6';
                  e.currentTarget.style.color = '#0891b2';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#eef5f6';
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Torn edge bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-16 pointer-events-none">
        <svg viewBox="0 0 1440 64" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path
            d="M0,40 L60,20 L120,50 L200,10 L300,45 L400,15 L500,42 L600,8 L700,38 L800,12 L900,44 L1000,16 L1100,48 L1200,22 L1300,40 L1380,18 L1440,35 L1440,64 L0,64 Z"
            fill="#eef5f6"
          />
        </svg>
      </div>
    </section>
  );
}
