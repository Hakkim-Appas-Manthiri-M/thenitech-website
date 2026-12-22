'use client';

import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function HeroStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="h-72 w-72 rounded-full border border-[#2563EB]/25 bg-gradient-to-br from-[#2563EB]/12 via-white/70 to-[#0891B2]/15 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.28)] animate-pulse-ring" />
      <div className="absolute h-48 w-48 rotate-45 rounded-3xl border border-[#0891B2]/30" />
      <div className="absolute h-32 w-32 -rotate-12 rounded-2xl border border-[#3B82F6]/30" />
    </div>
  );
}

class ThreeErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroStaticFallback />;
    }
    return this.props.children;
  }
}

function DigitalNetworkCore() {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = [];
    const count = 42;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.05;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.14;
      outerRef.current.rotation.x = Math.sin(t * 0.3) * 0.12;
      outerRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.25;
      innerRef.current.rotation.z += delta * 0.12;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.18;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= delta * 0.16;
    }
  });

  return (
    <group ref={outerRef}>
      {/* Wireframe Architectural Geodesic Shell */}
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#2563EB" wireframe transparent opacity={0.32} />
      </mesh>

      {/* Luminous Inner Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#1D4ED8"
          emissive="#0891B2"
          emissiveIntensity={0.35}
          metalness={0.5}
          roughness={0.3}
          wireframe
        />
      </mesh>

      {/* Orbital Telemetry Rings */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.15, 0.016, 16, 100]} />
        <meshBasicMaterial color="#0891B2" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.5, 0]}>
        <torusGeometry args={[2.45, 0.012, 16, 100]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.4} />
      </mesh>

      {/* Connected Digital Nodes */}
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.048 : 0.03, 10, 10]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? '#0891B2' : '#2563EB'}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export const HeroThreeCanvas: React.FC = () => {
  const [webglSupported, setWebglSupported] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setWebglSupported(Boolean(gl));
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported || contextLost) {
    return <HeroStaticFallback />;
  }

  return (
    <ThreeErrorBoundary>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.8], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <ambientLight intensity={0.9} />
          <pointLight position={[6, 6, 6]} intensity={1.6} color="#0891B2" />
          <pointLight position={[-6, -4, 4]} intensity={1.2} color="#2563EB" />
          <DigitalNetworkCore />
        </Canvas>
      </div>
    </ThreeErrorBoundary>
  );
};
