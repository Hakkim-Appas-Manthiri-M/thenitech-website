'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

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
        <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Luminous Inner Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#2563EB"
          emissive="#22D3EE"
          emissiveIntensity={0.45}
          metalness={0.6}
          roughness={0.25}
          wireframe
        />
      </mesh>

      {/* Orbital Telemetry Rings */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.15, 0.014, 16, 100]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.5, 0]}>
        <torusGeometry args={[2.45, 0.01, 16, 100]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.35} />
      </mesh>

      {/* Connected Digital Nodes */}
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.045 : 0.028, 10, 10]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? '#22D3EE' : '#60A5FA'}
            transparent
            opacity={0.88}
          />
        </mesh>
      ))}
    </group>
  );
}

export const HeroThreeCanvas: React.FC = () => {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.8], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[6, 6, 6]} intensity={1.8} color="#22D3EE" />
        <pointLight position={[-6, -4, 4]} intensity={1.2} color="#2563EB" />
        <DigitalNetworkCore />
      </Canvas>
    </div>
  );
};
