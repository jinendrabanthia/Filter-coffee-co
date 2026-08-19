import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import './App.css';
import logoUrl from './assets/logo.png';

function FloatingCoffeeBean() {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} castShadow receiveShadow>
        {/* Approximating a coffee bean with a sphere, slightly scaled down on one axis */}
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial 
          color="#3B2F2F" 
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      
      <FloatingCoffeeBean />
      
      <Environment preset="city" />
      
      <ContactShadows 
        position={[0, -2.5, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4} 
        color="#2D2323"
      />
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
      
      <Text
        position={[0, 0, -4]}
        fontSize={2}
        color="#2D2323"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        letterSpacing={-0.05}
      >
        FILTER COFFEE CO.
      </Text>
    </>
  );
}

function App() {
  return (
    <div className="app-container">
      <div className="overlay">
        <header>
          <div className="logo">
            <img src={logoUrl} alt="Filter Coffee Co. Logo" className="logo-img" />
            <span>Filter Coffee Co.</span>
          </div>
          <nav>
            <a href="#about">About</a>
            <a href="#products">Our Blends</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main className="hero-content">
          <h1>Experience the Perfect Brew</h1>
          <p>Immersive, rich, and carefully crafted. Just like our coffee.</p>
          <button className="cta-button">Explore Collection</button>
        </main>
      </div>
      
      <div className="canvas-container">
        <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
          <color attach="background" args={['#F5F0EA']} />
          <Scene />
        </Canvas>
      </div>
    </div>
  );
}

export default App;
