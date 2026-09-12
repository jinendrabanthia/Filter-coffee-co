'use client';
import { useRef, useEffect, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

// ─── Cloud Particles ──────────────────────────────────────────────────────────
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
      // Distribute in a flattened ellipsoid cloud shape
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.5;
      const r = Math.pow(Math.random(), 0.5) * 5;

      const x = r * Math.cos(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * 0.6;
      const z = r * Math.cos(phi) * Math.sin(theta) * 0.5;

      positions[i3] = origins[i3] = x;
      positions[i3 + 1] = origins[i3 + 1] = y;
      positions[i3 + 2] = origins[i3 + 2] = z;

      // Each particle has a unique scatter direction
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

      // Simple noise
      float hash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 pos = position;

        // Perlin-like drift at rest
        float noiseX = sin(uTime * 0.3 + pos.y * 0.8) * 0.15;
        float noiseY = cos(uTime * 0.25 + pos.x * 0.6) * 0.1;
        float noiseZ = sin(uTime * 0.2 + pos.z * 0.5) * 0.08;
        pos += vec3(noiseX, noiseY, noiseZ);

        float progress = uProgress;
        // Scatter on progress
        float delay = hash(position) * 0.4;
        float localProgress = clamp((progress - delay) / (1.0 - delay), 0.0, 1.0);
        localProgress = localProgress * localProgress * (3.0 - 2.0 * localProgress); // smoothstep

        // Radial scatter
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

        // Soft circle with luminous center
        float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
        alpha *= alpha;
        // Warm-tinted cloud — very slight orange warmth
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

// ─── Floating 3D Decorative Shapes ────────────────────────────────────────────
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

// ─── Premium Elegant Props ────────────────────────────────────────────────────
function FloatingRing({ position, scale = 1 }) {
  const groupRef = useRef(null);
  const timeOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  // Generate speckles/stars inside and around the torus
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
      {/* Speckles */}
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

// ─── CSS Fallback for Mobile / Reduced Motion ─────────────────────────────────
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

// ─── Main Hero Section ────────────────────────────────────────────────────────
export default function HeroSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const fccTextRef = useRef(null);
  const [cssProgress, setCssProgress] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const isMobile = useRef(false);
  const prefersReduced = useRef(false);

  useEffect(() => {
    isMobile.current = window.innerWidth < 768;
    prefersReduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Create the pinned scroll sequence
    const tl = gsap.timeline({
      scrollTrigger: {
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
          // Only update state if needed to prevent infinite re-renders
          setTextVisible(p > 0.75);
        },
      },
    });

    tl.to(progressRef, { current: 1, duration: 1 }, 0);
    
    if (fccTextRef.current) {
      tl.to(fccTextRef.current, {
        rotationX: 360, // Front flip
        scale: 40,      // Massive zoom in
        opacity: 0,     // Fade out at the end
        ease: "power2.inOut",
        duration: 0.8
      }, 0);
    }

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  const use3D = !isMobile.current && !prefersReduced.current;

  return (
    <section ref={sectionRef} className="hero-section" style={{ backgroundColor: 'var(--bg-base)' }} id="hero">
      {/* 3D Canvas or CSS Fallback */}
      {use3D ? (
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
        <HeroFallback progress={cssProgress} />
      )}

      {/* Center FCC Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ perspective: '1000px' }}>
        <h2
          ref={fccTextRef}
          style={{
            fontFamily: '"Cooper Black", serif',
            fontSize: 'clamp(6rem, 15vw, 15rem)',
            color: '#111111',
            lineHeight: 1,
            textShadow: '0px 1px 0 #333, 0px 2px 0 #2d2d2d, 0px 3px 0 #282828, 0px 4px 0 #222, 0px 5px 0 #1c1c1c, 0px 6px 0 #161616, 0px 7px 0 #111, 0px 8px 0 #0a0a0a, 0px 12px 15px rgba(0,0,0,0.4)',
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center'
          }}
        >
          FCC
        </h2>
      </div>

      {/* Hero Background */}
      <div className="absolute inset-0 z-0 bg-[#F4F3ED] overflow-hidden">
        {/* Geometric Mesh Overlay */}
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
        
        {/* Blurred Shadow Blobs */}
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-[#6b7280] rounded-full mix-blend-multiply filter blur-[80px] opacity-20" />
        <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-[#4b5563] rounded-full mix-blend-multiply filter blur-[100px] opacity-15" />
        <div className="absolute top-[60%] left-[60%] w-80 h-80 bg-[#374151] rounded-full mix-blend-multiply filter blur-[90px] opacity-10" />
      </div>

      {/* Hero Text Reveal */}
      <div className="hero-text-reveal px-6 relative z-20 w-full h-full flex flex-col justify-center items-center md:items-start md:pl-32 lg:pl-48">
        <motion.div
          initial="hidden"
          animate={textVisible ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
          }}
          className="flex flex-col items-start"
        >
          {/* Main headline lines */}
          <div className="flex flex-col text-left headline-xl text-[#1e293b] leading-[1.05] max-w-[800px] font-bold" style={{ letterSpacing: '0.02em' }}>
            <div className="py-1">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -40, x: 0 },
                  visible: { 
                    opacity: [0, 1, 1, 1],
                    y: [-40, 0, 0, 0],
                    x: [0, 0, -30, 0],
                    transition: { duration: 3, times: [0, 0.2, 0.6, 1], ease: "easeInOut" }
                  }
                }}
              >
                A CREATIVE
              </motion.div>
            </div>
            
            <div className="py-1">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -40, x: 0 },
                  visible: { 
                    opacity: [0, 1, 1, 1],
                    y: [-40, 0, 0, 0],
                    x: [0, 0, -30, 0],
                    transition: { duration: 3, times: [0, 0.2, 0.6, 1], ease: "easeInOut" }
                  }
                }}
              >
                <motion.span 
                  className="inline-block cursor-pointer transition-colors duration-300 hover:text-[var(--accent-primary)]"
                  whileHover={{ skewX: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  WORLD OF
                </motion.span>
              </motion.div>
            </div>

            <div className="py-1">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -40, x: 0 },
                  visible: { 
                    opacity: [0, 1, 1, 1],
                    y: [-40, 0, 0, 0],
                    x: [0, 0, -30, 0],
                    transition: { duration: 3, times: [0, 0.2, 0.6, 1], ease: "easeInOut" }
                  }
                }}
              >
                MARKETING
              </motion.div>
            </div>

            <div className="py-1">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -40, x: 0 },
                  visible: { 
                    opacity: [0, 1, 1, 1],
                    y: [-40, 0, 0, 0],
                    x: [0, 0, -30, 0],
                    transition: { duration: 3, times: [0, 0.2, 0.6, 1], ease: "easeInOut" }
                  }
                }}
              >
                AWAITS
              </motion.div>
            </div>
          </div>

          {/* Scroll hint (visible before reveal) */}
          <motion.div
            animate={{ opacity: textVisible ? 0 : 1 }}
            transition={{ duration: 0.5 }}
            className="absolute -bottom-20 left-6 flex flex-col items-start gap-2 hidden"
          >
            <span className="tracked-out text-[#475569] text-[10px]">Scroll to Reveal</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#475569] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Yellow accent line bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px from-transparent to-transparent opacity-40" style={{ background: 'linear-gradient(to right, transparent, var(--accent-primary), transparent)' }} />
    </section>
  );
}
