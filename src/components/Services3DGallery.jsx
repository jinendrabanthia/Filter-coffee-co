import React, { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Define Unsplash placeholder photos for the 6 services
const servicePhotos = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=512&q=80', // Digital Marketing
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=512&q=80', // Social Media
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=512&q=80', // Production
  'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=512&q=80', // Influencer
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=512&q=80', // Content
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=512&q=80'  // Ads
];

const CUBE_SIZE = 0.95;
const GAP = 0.08;
const SPACING = CUBE_SIZE + GAP;

// Load a photo into a canvas texture without text overlays
function createCoffeeTextureFromImage(img, coffee) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Draw the coffee photo as background, cropped to fill square
  const size = Math.min(img.width, img.height);
  const sx = (img.width - size) / 2;
  const sy = (img.height - size) / 2;
  ctx.drawImage(img, sx, sy, size, size, 0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Hook to load all 6 service images and return textures
function useServiceTextures(servicesData) {
  const [textures, setTextures] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.ImageLoader();
    loader.setCrossOrigin('Anonymous');

    if (!servicesData || servicesData.length === 0) return;

    Promise.all(
      servicesData.map((service, i) =>
        new Promise((resolve) => {
          loader.load(servicePhotos[i], (img) => {
            resolve(createCoffeeTextureFromImage(img, service));
          }, undefined, () => {
            // Fallback: generate a canvas-only texture if image fails
            resolve(createFallbackTexture(service));
          });
        })
      )
    ).then((loaded) => {
      if (!cancelled) setTextures(loaded);
    });

    return () => { cancelled = true; };
  }, [servicesData]);

  return textures;
}

// Fallback texture if image loading fails
function createFallbackTexture(service) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(256, 256, 50, 256, 256, 360);
  gradient.addColorStop(0, service.bg);
  gradient.addColorStop(1, '#1a1a1a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Helper to calculate UVs so the texture splits perfectly across the 3x3 face
function createStickerGeometry(faceAxis, faceDir, cx, cy, cz, stickerSize) {
  const geom = new THREE.PlaneGeometry(stickerSize, stickerSize);
  const uvs = geom.attributes.uv;
  
  let gridX = 0, gridY = 0;
  
  if (faceAxis === 'z') { // Front/Back
    gridX = cx + 1;
    gridY = cy + 1;
    if (faceDir === -1) gridX = 2 - gridX; // flip back horizontally
  } else if (faceAxis === 'x') { // Right/Left
    gridX = faceDir === 1 ? 1 - cz : cz + 1; 
    gridY = cy + 1;
  } else if (faceAxis === 'y') { // Top/Bottom
    gridX = cx + 1;
    gridY = faceDir === 1 ? 1 - cz : cz + 1;
  }

  // Calculate 1/3rd UV window
  const uMin = gridX / 3;
  const uMax = (gridX + 1) / 3;
  const vMin = gridY / 3;
  const vMax = (gridY + 1) / 3;

  uvs.setXY(0, uMin, vMax); // Top-left
  uvs.setXY(1, uMax, vMax); // Top-right
  uvs.setXY(2, uMin, vMin); // Bottom-left
  uvs.setXY(3, uMax, vMin); // Bottom-right
  
  uvs.needsUpdate = true;
  return geom;
}

// Individual cubie with photo sticker faces
function Cubie({ position, textures, onClick }) {
  const [x, y, z] = position;
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const stickers = useMemo(() => {
    if (!textures) return [];
    const result = [];
    const offset = CUBE_SIZE / 2 + 0.005;
    const stickerSize = CUBE_SIZE * 0.92;

    // Front (z=1) -> Mocha [4]
    if (z === 1) {
      result.push(
        <mesh key="front" position={[0, 0, offset]}>
          <primitive object={createStickerGeometry('z', 1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[4]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }
    // Back (z=-1) -> Cold Brew [5]
    if (z === -1) {
      result.push(
        <mesh key="back" position={[0, 0, -offset]} rotation={[0, Math.PI, 0]}>
          <primitive object={createStickerGeometry('z', -1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[5]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }
    // Right (x=1) -> Espresso [0]
    if (x === 1) {
      result.push(
        <mesh key="right" position={[offset, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <primitive object={createStickerGeometry('x', 1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[0]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }
    // Left (x=-1) -> Latte [1]
    if (x === -1) {
      result.push(
        <mesh key="left" position={[-offset, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <primitive object={createStickerGeometry('x', -1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[1]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }
    // Top (y=1) -> Cappuccino [2]
    if (y === 1) {
      result.push(
        <mesh key="top" position={[0, offset, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <primitive object={createStickerGeometry('y', 1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[2]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }
    // Bottom (y=-1) -> Americano [3]
    if (y === -1) {
      result.push(
        <mesh key="bottom" position={[0, -offset, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <primitive object={createStickerGeometry('y', -1, x, y, z, stickerSize)} attach="geometry" />
          <meshStandardMaterial map={textures[3]} roughness={0.3} metalness={0.05} />
        </mesh>
      );
    }

    return result;
  }, [x, y, z, textures]);

  // Hover glow effect
  useFrame(() => {
    if (meshRef.current) {
      const targetEmissive = hovered ? 0.2 : 0;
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
          color="#111111"
          roughness={0.3}
          metalness={0.3}
          emissive="#D8125B"
          emissiveIntensity={0}
        />
      </mesh>
      {stickers}
    </group>
  );
}

// The animated Rubik's cube with Earth-like diagonal rotation and continuous motion
function RubiksCubeModel({ targetFace, servicesData, onCubeClick, isMobile }) {
  const orbitRef = useRef();
  const targetGroupRef = useRef();
  const spinRef = useRef();
  const rotatingLayerRef = useRef();
  const tiltGroupRef = useRef();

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

  // Load real photo textures
  const textures = useServiceTextures(servicesData);

  // Animation state for manual face rotation
  const animState = useRef({
    isAnimating: false,
    axis: null,
    layerValue: null,
    direction: 1,
    progress: 0,
    targetAngle: Math.PI / 2,
  });

  const startFaceRotation = useCallback((axis, layerValue, direction) => {
    if (animState.current.isAnimating) return;

    animState.current.isAnimating = true;
    animState.current.axis = axis;
    animState.current.layerValue = layerValue;
    animState.current.direction = direction;
    animState.current.progress = 0;
  }, []);

  const handleCubieClick = useCallback((x, y, z) => {
    // If a target face is active (a service is selected), clicking the cube acts as a button
    if (targetFace && onCubeClick) {
      onCubeClick();
      return;
    }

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
  }, [startFaceRotation, targetFace, onCubeClick]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // 1. Gentle diagonal orbital / floating motion like Earth moving in space
    if (orbitRef.current) {
      orbitRef.current.position.x = Math.sin(t * 0.7) * 0.16;
      orbitRef.current.position.y = Math.sin(t * 0.7) * 0.16;
      orbitRef.current.position.z = Math.cos(t * 0.5) * 0.08;
    }

    // 2. Continuous rotation around Earth's tilted diagonal polar axis & Tilt handling
    if (targetFace) {
      // Bring tilt to flat [0,0,0] so the face is perfectly clear to the camera
      if (tiltGroupRef.current) {
        tiltGroupRef.current.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)), 0.08);
      }
      // Bring spin to nearest 360 degree multiple so absolute faces are aligned correctly
      if (spinRef.current) {
        const currentY = spinRef.current.rotation.y;
        const targetY = Math.round(currentY / (Math.PI * 2)) * Math.PI * 2;
        spinRef.current.rotation.y = THREE.MathUtils.lerp(currentY, targetY, 0.08);
      }
    } else {
      // Restore diagonal tilt
      if (tiltGroupRef.current) {
        tiltGroupRef.current.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.26, 0, -0.41)), 0.04);
      }
      // Continuous rotation
      if (spinRef.current) {
        spinRef.current.rotation.y += delta * 0.35;
      }
    }

    // 3. Smooth face orientation when a service button is clicked
    if (targetGroupRef.current) {
      const targetQuat = new THREE.Quaternion();
      if (targetFace) {
        switch (targetFace) {
          case 'Front': targetQuat.setFromEuler(new THREE.Euler(0, 0, 0)); break;
          case 'Back': targetQuat.setFromEuler(new THREE.Euler(0, Math.PI, 0)); break;
          case 'Right': targetQuat.setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)); break;
          case 'Left': targetQuat.setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)); break;
          case 'Top': targetQuat.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)); break;
          case 'Bottom': targetQuat.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)); break;
        }
      } else {
        targetQuat.setFromEuler(new THREE.Euler(0, 0, 0));
      }
      targetGroupRef.current.quaternion.slerp(targetQuat, 0.08);
    }

    // 4. Animate manual face rotation if a cubie was clicked
    if (animState.current.isAnimating && rotatingLayerRef.current) {
      const speed = 3.5;
      animState.current.progress += delta * speed;

      const progressT = Math.min(animState.current.progress / 1, 1);
      const eased = progressT < 0.5 ? 2 * progressT * progressT : 1 - Math.pow(-2 * progressT + 2, 2) / 2;
      const angle = eased * animState.current.targetAngle * animState.current.direction;

      const { axis } = animState.current;
      if (axis === 'x') rotatingLayerRef.current.rotation.x = angle;
      else if (axis === 'y') rotatingLayerRef.current.rotation.y = angle;
      else if (axis === 'z') rotatingLayerRef.current.rotation.z = angle;

      if (progressT >= 1) {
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

  // Don't render until textures are loaded
  if (!textures) return null;

  return (
    <group 
      ref={orbitRef} 
      position={isMobile ? [0, 0, -2.5] : [1.2, 0, 0]} 
      scale={isMobile ? 0.65 : 1}
    >
      {/* Earth's Axial Tilt: 23.5° (~0.41 rad) diagonal tilt with 15° pitch for rich 3D perspective */}
      <group ref={tiltGroupRef}>
        <group ref={targetGroupRef}>
          <group ref={spinRef}>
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
        </group>
      </group>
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

export default function Services3DGallery({ targetFace, servicesData = [], onCubeClick, isMobile }) {
  const controlsRef = useRef(null);

  return (
    <div className="w-full h-full absolute inset-0 z-0 flex items-center">
      <Canvas camera={{ position: [1.5, 0, 7.5], fov: 40 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <directionalLight position={[-5, -5, 5]} intensity={0.4} color="#D8125B" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#FF3B00" />
        <Environment preset="city" />

        <RubiksCubeModel targetFace={targetFace} servicesData={servicesData} onCubeClick={onCubeClick} isMobile={isMobile} />

        <OrbitControls
          ref={controlsRef}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI - Math.PI / 6}
          autoRotate={false}
        />
      </Canvas>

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
