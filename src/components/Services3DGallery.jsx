import React, { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 6 Coffee Types for the 6 faces
const coffees = [
  { name: 'Espresso', color: '#3B1A0A', accent: '#D4A574', face: 'Right' },
  { name: 'Latte', color: '#C4956A', accent: '#F5E6D3', face: 'Left' },
  { name: 'Cappuccino', color: '#6B3A2A', accent: '#E8C9A0', face: 'Top' },
  { name: 'Americano', color: '#1A0E08', accent: '#8B6B4A', face: 'Bottom' },
  { name: 'Mocha', color: '#4A2C1A', accent: '#C69C6D', face: 'Front' },
  { name: 'Cold Brew', color: '#0D0D0D', accent: '#4A7C9B', face: 'Back' }
];

const CUBE_SIZE = 0.95;
const GAP = 0.08;
const SPACING = CUBE_SIZE + GAP;

// Generate a coffee-themed canvas texture for each face
function createCoffeeTexture(coffee, faceIndex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createRadialGradient(256, 256, 50, 256, 256, 360);
  gradient.addColorStop(0, coffee.accent);
  gradient.addColorStop(1, coffee.color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  // Coffee ring stain pattern
  ctx.strokeStyle = coffee.accent + '40';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(256 + (i - 1.5) * 40, 256, 80 + i * 30, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Subtle coffee bean shapes
  ctx.fillStyle = coffee.color + '80';
  for (let i = 0; i < 6; i++) {
    const bx = 100 + Math.sin(i * 1.2) * 150;
    const by = 100 + Math.cos(i * 0.8) * 150;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(i * 0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Face number
  ctx.fillStyle = coffee.accent + 'CC';
  ctx.font = 'bold 120px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`0${faceIndex + 1}`, 256, 200);

  // Coffee name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 42px "Inter", sans-serif';
  ctx.fillText(coffee.name, 256, 340);

  // Decorative line
  ctx.strokeStyle = coffee.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(156, 380);
  ctx.lineTo(356, 380);
  ctx.stroke();

  // Sub text
  ctx.fillStyle = '#FFFFFF99';
  ctx.font = '22px "Inter", sans-serif';
  ctx.fillText('FILTER COFFEE CO.', 256, 420);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Individual cubie with colored sticker faces
function Cubie({ position, textures, onClick }) {
  const [x, y, z] = position;
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const stickers = useMemo(() => {
    const result = [];
    const offset = CUBE_SIZE / 2 + 0.005;
    const stickerSize = CUBE_SIZE * 0.92;

    // Front (z=1) -> Mocha
    if (z === 1) {
      result.push(
        <mesh key="front" position={[0, 0, offset]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[4]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }
    // Back (z=-1) -> Cold Brew
    if (z === -1) {
      result.push(
        <mesh key="back" position={[0, 0, -offset]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[5]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }
    // Right (x=1) -> Espresso
    if (x === 1) {
      result.push(
        <mesh key="right" position={[offset, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[0]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }
    // Left (x=-1) -> Latte
    if (x === -1) {
      result.push(
        <mesh key="left" position={[-offset, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[1]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }
    // Top (y=1) -> Cappuccino
    if (y === 1) {
      result.push(
        <mesh key="top" position={[0, offset, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[2]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }
    // Bottom (y=-1) -> Americano
    if (y === -1) {
      result.push(
        <mesh key="bottom" position={[0, -offset, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[stickerSize, stickerSize]} />
          <meshStandardMaterial map={textures[3]} roughness={0.4} metalness={0.1} />
        </mesh>
      );
    }

    return result;
  }, [x, y, z, textures]);

  // Hover glow effect
  useFrame(() => {
    if (meshRef.current) {
      const targetEmissive = hovered ? 0.15 : 0;
      const mat = meshRef.current.material;
      if (mat) {
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, targetEmissive, 0.1);
      }
    }
  });

  return (
    <group position={[x * SPACING, y * SPACING, z * SPACING]}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'default'; }}
        onClick={(e) => { e.stopPropagation(); if (onClick) onClick(x, y, z); }}
      >
        <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, CUBE_SIZE]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.3}
          metalness={0.2}
          emissive="#0891b2"
          emissiveIntensity={0}
        />
      </mesh>
      {stickers}
    </group>
  );
}

// The animated Rubik's cube with face rotation
function RubiksCubeModel({ onFaceClick }) {
  const groupRef = useRef();
  const rotatingLayerRef = useRef();
  const [cubies, setCubies] = useState(() => {
    const cubes = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          cubes.push({ id: `${x},${y},${z}`, position: [x, y, z] });
        }
      }
    }
    return cubes;
  });

  // Create textures once
  const textures = useMemo(() => {
    return coffees.map((coffee, i) => createCoffeeTexture(coffee, i));
  }, []);

  // Animation state for face rotation
  const animState = useRef({
    isAnimating: false,
    axis: null,
    layerValue: null,
    direction: 1,
    progress: 0,
    targetAngle: Math.PI / 2,
  });

  // Auto-rotate a random face periodically
  const autoRotateTimer = useRef(0);

  const startFaceRotation = useCallback((axis, layerValue, direction) => {
    if (animState.current.isAnimating) return;

    animState.current.isAnimating = true;
    animState.current.axis = axis;
    animState.current.layerValue = layerValue;
    animState.current.direction = direction;
    animState.current.progress = 0;

    // Determine which face was clicked for the info panel
    let faceName = '';
    if (axis === 'x' && layerValue === 1) faceName = 'Espresso';
    else if (axis === 'x' && layerValue === -1) faceName = 'Latte';
    else if (axis === 'y' && layerValue === 1) faceName = 'Cappuccino';
    else if (axis === 'y' && layerValue === -1) faceName = 'Americano';
    else if (axis === 'z' && layerValue === 1) faceName = 'Mocha';
    else if (axis === 'z' && layerValue === -1) faceName = 'Cold Brew';

    if (faceName && onFaceClick) onFaceClick(faceName);
  }, [onFaceClick]);

  const handleCubieClick = useCallback((x, y, z) => {
    if (x === 1) startFaceRotation('x', 1, 1);
    else if (x === -1) startFaceRotation('x', -1, -1);
    else if (y === 1) startFaceRotation('y', 1, 1);
    else if (y === -1) startFaceRotation('y', -1, -1);
    else if (z === 1) startFaceRotation('z', 1, 1);
    else if (z === -1) startFaceRotation('z', -1, -1);
    else {
      const axes = ['x', 'y', 'z'];
      const randomAxis = axes[Math.floor(Math.random() * 3)];
      const randomLayer = Math.random() > 0.5 ? 1 : -1;
      startFaceRotation(randomAxis, randomLayer, 1);
    }
  }, [startFaceRotation]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Gentle idle rotation
    if (!animState.current.isAnimating) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;

      // Auto rotate a face every ~4 seconds
      autoRotateTimer.current += delta;
      if (autoRotateTimer.current > 4) {
        autoRotateTimer.current = 0;
        const axes = ['x', 'y', 'z'];
        const randomAxis = axes[Math.floor(Math.random() * 3)];
        const randomLayer = [-1, 0, 1][Math.floor(Math.random() * 3)];
        const randomDir = Math.random() > 0.5 ? 1 : -1;
        startFaceRotation(randomAxis, randomLayer, randomDir);
      }
    }

    // Animate face rotation
    if (animState.current.isAnimating && rotatingLayerRef.current) {
      const speed = 3.5;
      animState.current.progress += delta * speed;

      const t = Math.min(animState.current.progress / 1, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const angle = eased * animState.current.targetAngle * animState.current.direction;

      const { axis } = animState.current;
      if (axis === 'x') rotatingLayerRef.current.rotation.x = angle;
      else if (axis === 'y') rotatingLayerRef.current.rotation.y = angle;
      else if (axis === 'z') rotatingLayerRef.current.rotation.z = angle;

      if (t >= 1) {
        rotatingLayerRef.current.rotation.set(0, 0, 0);

        const { axis: a, layerValue: lv, direction: d } = animState.current;
        setCubies(prev => prev.map(cubie => {
          const [cx, cy, cz] = cubie.position;
          const axisIdx = a === 'x' ? 0 : a === 'y' ? 1 : 2;
          if (cubie.position[axisIdx] !== lv) return cubie;

          let newPos = [...cubie.position];
          if (a === 'x') {
            newPos[1] = d > 0 ? -cz : cz;
            newPos[2] = d > 0 ? cy : -cy;
          } else if (a === 'y') {
            newPos[0] = d > 0 ? cz : -cz;
            newPos[2] = d > 0 ? -cx : cx;
          } else {
            newPos[0] = d > 0 ? -cy : cy;
            newPos[1] = d > 0 ? cx : -cx;
          }
          return { ...cubie, position: newPos };
        }));

        animState.current.isAnimating = false;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {cubies.map((cubie) => (
        <Cubie
          key={cubie.id}
          position={cubie.position}
          textures={textures}
          onClick={handleCubieClick}
        />
      ))}
      <group ref={rotatingLayerRef} />
    </group>
  );
}

// Coffee info popup
function CoffeeInfoPanel({ coffeeName, visible }) {
  const coffee = coffees.find(c => c.name === coffeeName);
  if (!coffee || !visible) return null;

  return (
    <div style={{
      position: 'absolute',
      bottom: '80px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'linear-gradient(135deg, rgba(20,20,20,0.95), rgba(40,30,20,0.95))',
      border: `1px solid ${coffee.accent}50`,
      borderRadius: '16px',
      padding: '20px 36px',
      color: '#fff',
      fontFamily: '"Inter", sans-serif',
      textAlign: 'center',
      backdropFilter: 'blur(20px)',
      zIndex: 30,
      animation: 'fadeInUp 0.4s ease-out',
      boxShadow: `0 0 40px ${coffee.accent}20`,
    }}>
      <div style={{ fontSize: '11px', letterSpacing: '3px', opacity: 0.5, marginBottom: '6px', textTransform: 'uppercase' }}>
        {coffee.face} Face
      </div>
      <div style={{ fontSize: '28px', fontWeight: 700, color: coffee.accent, letterSpacing: '1px' }}>
        {coffee.name}
      </div>
      <div style={{ width: '40px', height: '2px', background: coffee.accent, margin: '10px auto', borderRadius: '1px' }} />
      <div style={{ fontSize: '12px', opacity: 0.6 }}>
        Click cubies to rotate faces
      </div>
    </div>
  );
}

export default function Services3DGallery() {
  const [activeCoffee, setActiveCoffee] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const timeoutRef = useRef(null);

  const handleFaceClick = useCallback((coffeeName) => {
    setActiveCoffee(coffeeName);
    setShowInfo(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowInfo(false), 3000);
  }, []);

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  return (
    <div className="w-full h-full absolute inset-0 z-0">
      <Canvas camera={{ position: [5, 4, 5], fov: 40 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} castShadow />
        <directionalLight position={[-5, -5, 5]} intensity={0.4} color="#0891b2" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#FF3B00" />
        <Environment preset="city" />

        <RubiksCubeModel onFaceClick={handleFaceClick} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI - Math.PI / 6}
          autoRotate={false}
        />
      </Canvas>

      <CoffeeInfoPanel coffeeName={activeCoffee} visible={showInfo} />

      <div style={{
        position: 'absolute',
        bottom: '24px',
        right: '24px',
        color: 'rgba(255,255,255,0.3)',
        fontSize: '12px',
        fontFamily: 'monospace',
        pointerEvents: 'none',
        letterSpacing: '1px',
      }}>
        ← Drag to orbit · Click cubies to rotate →
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}
