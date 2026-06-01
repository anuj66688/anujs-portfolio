// Background.tsx - R3F Starfield and Holographic Grid Floor

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function BackgroundParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate 800 random particle coordinates
  const count = 800;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Distribute particles in a wide 3D space
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    speeds[i] = 0.02 + Math.random() * 0.05;
  }

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    // Slow, drifting rotation
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.008;

    // Slowly move particles downward to simulate floating upward
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= speeds[i] * 0.05;
      if (pos[i * 3 + 1] < -25) {
        pos[i * 3 + 1] = 25; // Reset to top
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f0ff"
        size={0.065}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function GridFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    // Gentle floating hum
    gridRef.current.position.y = -4 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[80, 40, '#00f0ff', '#004488']}
      position={[0, -4, 0]}
    >
      <lineBasicMaterial
        transparent={true}
        opacity={0.25}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </gridHelper>
  );
}
