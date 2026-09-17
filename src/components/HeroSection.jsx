'use client';
import { useRef, useEffect, useMemo, useState, useCallback } from 'react';
import creativeVideo from '../creative world video/can_you_make_me_a_video_of_.mp4';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Detect mobile / touch (React hook, SSR-safe) ────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

// ─── Perlin noise simplex approximation ───────────────────────────────────────
function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
function lerp(t, a, b) { return a + t * (b - a); }
function grad(hash, x, y, z) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}

const perm = (() => {
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = p.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return [...p, ...p];
})();

function noise3D(x, y, z) {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
  x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z);
  const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z;
  const B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;
  return lerp(w,
    lerp(v, lerp(u, grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z)),
      lerp(u, grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z))),
    lerp(v, lerp(u, grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1)),
      lerp(u, grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1))));
}

// ─── Cloud Particles (DESKTOP ONLY) ──────────────────────────────────────────
const PARTICLE_COUNT = 4000;

function CloudParticles({ progressRef }) {
  const meshRef = useRef(null);
  const { viewport } = useThree();

  const { positions, origins, velocities, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const origins = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.5;
      const r = Math.pow(Math.random(), 0.5) * 5;

      const x = r * Math.cos(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * 0.6;
      const z = r * Math.cos(phi) * Math.sin(theta) * 0.5;

      positions[i3] = origins[i3] = x;
      positions[i3 + 1] = origins[i3 + 1] = y;
      positions[i3 + 2] = origins[i3 + 2] = z;

      const scatterTheta = Math.random() * Math.PI * 2;
      const scatterR = 3 + Math.random() * 8;
      velocities[i3] = Math.cos(scatterTheta) * scatterR;
      velocities[i3 + 1] = (Math.random() - 0.5) * scatterR * 0.5;
      velocities[i3 + 2] = Math.sin(scatterTheta) * scatterR * 0.3;

      sizes[i] = 0.015 + Math.random() * 0.04;
    }
    return { positions, origins, velocities, sizes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aSize;
      varying float vAlpha;
      uniform float uTime;
      uniform float uProgress;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 pos = position;

        float noiseX = sin(uTime * 0.3 + pos.y * 0.8) * 0.15;
        float noiseY = cos(uTime * 0.25 + pos.x * 0.6) * 0.1;
        float noiseZ = sin(uTime * 0.2 + pos.z * 0.5) * 0.08;
        pos += vec3(noiseX, noiseY, noiseZ);

        float progress = uProgress;
        float delay = hash(position) * 0.4;
        float localProgress = clamp((progress - delay) / (1.0 - delay), 0.0, 1.0);
        localProgress = localProgress * localProgress * (3.0 - 2.0 * localProgress);

        vec3 scatterDir = normalize(pos + vec3(0.001));
        pos += scatterDir * localProgress * 8.0;

        vAlpha = 1.0 - localProgress;
        vAlpha *= (0.4 + hash(position + vec3(0.5)) * 0.6);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * (800.0 / -mvPosition.z) * (1.0 - localProgress * 0.5);
      }
    `,
    fragmentShader: `
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float dist = length(uv);
        if (dist > 0.5) discard;

        float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
        alpha *= alpha;
        gl_FragColor = vec4(0.97, 0.93, 0.90, alpha * vAlpha * 0.85);
      }
    `,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
    },
  }), []);

  useFrame(({ clock }) => {
    if (material) {
      material.uniforms.uTime.value = clock.elapsedTime;
      material.uniforms.uProgress.value = progressRef.current;
    }
  });

  return (
    <points ref={meshRef} geometry={geometry} material={material} />
  );
}

// ─── Floating 3D Decorative Shapes (DESKTOP ONLY) ────────────────────────────
function FloatingShape({ position, color, shape = 'sphere', scale = 1 }) {
  const meshRef = useRef(null);
  const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime + timeOffset;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {shape === 'sphere' && <sphereGeometry args={[0.3, 32, 32]} />}
      {shape === 'box' && <boxGeometry args={[0.4, 0.4, 0.4]} />}
      {shape === 'torus' && <torusGeometry args={[0.3, 0.1, 16, 60]} />}
      <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
    </mesh>
  );
}

function FloatingRing({ position, scale = 1 }) {
  const groupRef = useRef(null);
  const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  const stars = useMemo(() => {
    const arr = [];
    for(let i=0; i<40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 0.8 + Math.random() * 0.4; 
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      const z = (Math.random() - 0.5) * 0.5;
      arr.push([x, y, z]);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime + timeOffset;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
    groupRef.current.rotation.x = t * 0.1;
    groupRef.current.rotation.y = t * 0.15;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[1, 0.3, 32, 64]} />
        <meshStandardMaterial color="#050505" roughness={0.2} metalness={0.9} />
      </mesh>
      {stars.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="#ffffff" opacity={0.6} transparent />
        </mesh>
      ))}
    </group>
  );
}

function OrangeDot({ position, scale = 1 }) {
  const groupRef = useRef(null);
  const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime + timeOffset;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.2;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    groupRef.current.rotation.y = Math.cos(t * 0.3) * 0.2;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshBasicMaterial color="#FF5722" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.008, 16, 64]} />
        <meshBasicMaterial color="#FF5722" opacity={0.8} transparent />
      </mesh>
    </group>
  );
}

// ─── Desktop CSS Fallback (reduced-motion path for desktop) ──────────────────
function HeroFallback({ progress }) {
  return (
    <div
      className="absolute inset-0 transition-opacity duration-1000"
      style={{
        background: `radial-gradient(ellipse at center, 
          rgba(247,244,227,${0.15 * (1 - progress)}) 0%, 
          rgba(28,28,28,${0.5 * (1 - progress)}) 40%, 
          rgba(10,10,10,1) 100%)`,
        filter: `blur(${(1 - progress) * 20}px)`,
      }}
    />
  );
}

// ─── Mobile CSS Blob Fallback — zero WebGL, pure CSS ─────────────────────────
// Replaces the full 3D particle cloud on mobile for 60fps performance
function MobileHeroBackground({ reduced }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 120% 80% at 50% 50%, #f7f3e2 0%, #e8e3d0 35%, #d4cfc0 70%, #c5bfaf 100%)',
        }}
      />

      {/* Animated blob 1 — large warm glow */}
      <div
        className={reduced ? '' : 'mobile-blob-1'}
        style={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          width: '60vw',
          height: '60vw',
          maxWidth: '320px',
          maxHeight: '320px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(220,200,160,0.7) 0%, rgba(200,180,140,0.3) 50%, transparent 70%)',
          filter: 'blur(40px)',
          willChange: reduced ? 'auto' : 'transform',
        }}
      />

      {/* Animated blob 2 — cooler mid tone */}
      <div
        className={reduced ? '' : 'mobile-blob-2'}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '0%',
          width: '70vw',
          height: '70vw',
          maxWidth: '360px',
          maxHeight: '360px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(180,165,145,0.5) 0%, rgba(160,150,135,0.2) 50%, transparent 70%)',
          filter: 'blur(50px)',
          willChange: reduced ? 'auto' : 'transform',
        }}
      />

      {/* Animated blob 3 — small accent */}
      <div
        className={reduced ? '' : 'mobile-blob-3'}
        style={{
          position: 'absolute',
          top: '50%',
          left: '40%',
          width: '40vw',
          height: '40vw',
          maxWidth: '200px',
          maxHeight: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,185,160,0.4) 0%, transparent 60%)',
          filter: 'blur(30px)',
          willChange: reduced ? 'auto' : 'transform',
        }}
      />

      {/* Geometric mesh overlay (same as desktop, lightweight SVG) */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0L100 100M100 0L0 100' stroke='%23000' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}

// ─── Video Reveal ─────────────────────────────────────────────────────────────
function VideoReveal({ visible }) {
  const videoRef = useRef(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (visible && videoRef.current && !hasPlayed) {
      videoRef.current.play().catch((e) => console.log('Video play error:', e));
      setHasPlayed(true);
    }
  }, [visible, hasPlayed]);

  const handleVideoEnd = useCallback(() => {
    if (!hasScrolled) {
      setHasScrolled(true);
      
      const st = ScrollTrigger.getById('hero-st');
      let targetScroll = st ? st.end : window.scrollY + window.innerHeight * 2;
      
      const aboutEl = document.getElementById('about');
      if (aboutEl && st) {
        const marqueeEl = aboutEl.previousElementSibling;
        if (marqueeEl) {
          targetScroll = st.end + marqueeEl.offsetHeight;
        }
      }

      const startScroll = window.scrollY;
      const distance = targetScroll - startScroll;
      const duration = 1500;
      let startTime = null;

      function easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
      }

      function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const nextScroll = easeInOutCubic(timeElapsed, startScroll, distance, duration);
        window.scrollTo(0, nextScroll);
        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      }

      requestAnimationFrame(animation);
    }
    
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log('Video loop error:', e));
    }
  }, [hasScrolled]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-black"
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <video
        ref={videoRef}
        src={creativeVideo}
        className="w-full h-full object-cover"
        muted
        playsInline
        onEnded={handleVideoEnd}
      />
    </motion.div>
  );
}

// ─── Main Hero Section ────────────────────────────────────────────────────────
export default function HeroSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const fccTextRef = useRef(null);
  const [cssProgress, setCssProgress] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(true);

  const isMobile = useIsMobile();
  const prefersReduced = usePrefersReducedMotion();

  // ── Desktop: GSAP ScrollTrigger pin + 3D scatter ─────────────────────────
  useEffect(() => {
    if (isMobile) return; // Skip entirely on mobile

    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'hero-st',
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;
          setCssProgress(p);
          setTextVisible(p > 0.75);
        },
      },
    });

    tl.to(progressRef, { current: 1, duration: 1 }, 0);
    
    if (fccTextRef.current) {
      tl.to(fccTextRef.current, {
        rotationX: 360,
        scale: 40,
        opacity: 0,
        ease: 'power2.inOut',
        duration: 0.8,
      }, 0);
    }

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [isMobile]);

  // ── Mobile: IntersectionObserver fade-out (no GSAP pin, no 100vh jank) ───
  useEffect(() => {
    if (!isMobile) return;

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setMobileVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [isMobile]);

  // Desktop: 3D WebGL canvas path
  const use3D = !isMobile && !prefersReduced;

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      style={{ backgroundColor: 'var(--bg-base)' }}
      id="hero"
    >
      {/* ── Background rendering: 3D (desktop) or CSS blobs (mobile) ── */}
      {isMobile ? (
        // MOBILE PATH: Zero WebGL — pure CSS animated blobs
        <MobileHeroBackground reduced={prefersReduced} />
      ) : use3D ? (
        // DESKTOP 3D PATH: Full WebGL particle cloud
        <div className="hero-canvas">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 60 }}
            dpr={[1, 1.5]}
            gl={{ antialias: false, alpha: true }}
          >
            <ambientLight intensity={0.4} />
            <pointLight position={[2, 2, 2]} color="#ffffff" intensity={0.8} />
          </Canvas>
        </div>
      ) : (
        // DESKTOP reduced-motion PATH
        <HeroFallback progress={cssProgress} />
      )}

      {/* ── Hero Background decorative layer (desktop only) ── */}
      {!isMobile && (
        <div className="absolute inset-0 z-0 bg-[#F4F3ED] overflow-hidden">
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0L100 100M100 0L0 100' stroke='%23000' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '150px 150px'
            }}
          />
          <div 
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0L200 100L100 200L0 100Z' stroke='%23000' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '300px 300px'
            }}
          />
          <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-[#6b7280] rounded-full mix-blend-multiply filter blur-[80px] opacity-20" />
          <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-[#4b5563] rounded-full mix-blend-multiply filter blur-[100px] opacity-15" />
          <div className="absolute top-[60%] left-[60%] w-80 h-80 bg-[#374151] rounded-full mix-blend-multiply filter blur-[90px] opacity-10" />
        </div>
      )}

      {/* ── Center FCC Text ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        style={{
          perspective: '1000px',
          // Mobile: fade out when scrolled away
          opacity: isMobile ? (mobileVisible ? 1 : 0) : 1,
          transition: isMobile ? 'opacity 0.5s ease' : 'none',
        }}
      >
        <h2
          ref={fccTextRef}
          style={{
            fontFamily: '"Cooper Black", serif',
            // Mobile: smaller clamp so it fits 375px–428px cleanly
            fontSize: isMobile
              ? 'clamp(3.5rem, 22vw, 7rem)'
              : 'clamp(6rem, 15vw, 15rem)',
            color: '#111111',
            lineHeight: 1,
            textShadow: '0px 1px 0 #333, 0px 2px 0 #2d2d2d, 0px 3px 0 #282828, 0px 4px 0 #222, 0px 5px 0 #1c1c1c, 0px 6px 0 #161616, 0px 7px 0 #111, 0px 8px 0 #0a0a0a, 0px 12px 15px rgba(0,0,0,0.4)',
            // Mobile: simple fade-scale exit instead of GPU-heavy 3D flip
            transformStyle: isMobile ? 'flat' : 'preserve-3d',
            transformOrigin: 'center center',
          }}
        >
          FCC
        </h2>
      </div>

      {/* ── Creative World Video Reveal (desktop only — too heavy for mobile autoplay) ── */}
      {!isMobile && <VideoReveal visible={textVisible} />}

      {/* ── Mobile CTA hint ── */}
      {isMobile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-10"
        >
          <span
            className="font-display font-bold text-xs tracking-[0.25em] uppercase"
            style={{ color: 'rgba(17,17,17,0.45)' }}
          >
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: 'rgba(17,17,17,0.35)', fontSize: '1rem' }}
          >
            ↓
          </motion.div>
        </motion.div>
      )}

      {/* ── Yellow accent line bottom ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px from-transparent to-transparent opacity-40"
        style={{ background: 'linear-gradient(to right, transparent, var(--accent-primary), transparent)' }}
      />
    </section>
  );
}
