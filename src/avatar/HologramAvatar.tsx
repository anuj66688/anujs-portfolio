// HologramAvatar.tsx - Interactive Procedural 3D AI Avatar for Anuj Arun Kumar with tech suit and nice face

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HologramAvatarProps {
  isSpeaking: boolean;
}

export default function HologramAvatar({ isSpeaking }: HologramAvatarProps) {
  const avatarGroup = useRef<THREE.Group>(null);
  const headGroup = useRef<THREE.Group>(null);
  const jawRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const orbitalRing1 = useRef<THREE.Mesh>(null);
  const orbitalRing2 = useRef<THREE.Mesh>(null);
  const neckRing = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // 1. Gentle floating bobbing animation
    if (avatarGroup.current) {
      avatarGroup.current.position.y = Math.sin(elapsed * 1.5) * 0.15;
      // Slight default rotation idle
      avatarGroup.current.rotation.y = Math.sin(elapsed * 0.5) * 0.05;
    }

    // 2. Eye tracking: Lerp eyes to look at mouse coordinates
    const mx = state.pointer.x; // range [-1, 1]
    const my = state.pointer.y; // range [-1, 1]

    if (leftEyeRef.current && rightEyeRef.current && headGroup.current) {
      // Smoothly rotate head slightly toward pointer
      headGroup.current.rotation.y = THREE.MathUtils.lerp(headGroup.current.rotation.y, mx * 0.35, 0.1);
      headGroup.current.rotation.x = THREE.MathUtils.lerp(headGroup.current.rotation.x, -my * 0.25, 0.1);

      // Rotate internal pupil/core structures of the eyes towards mouse
      leftEyeRef.current.position.x = -0.32 + mx * 0.08;
      leftEyeRef.current.position.y = 0.15 + my * 0.06;
      rightEyeRef.current.position.x = 0.32 + mx * 0.08;
      rightEyeRef.current.position.y = 0.15 + my * 0.06;
    }

    // 3. Jaw / Lip-Sync speech animation
    if (jawRef.current) {
      if (isSpeaking) {
        // High frequency oscillating mouth opening
        const jawOpen = Math.abs(Math.sin(elapsed * 18)) * 0.15;
        jawRef.current.position.y = THREE.MathUtils.lerp(jawRef.current.position.y, -0.45 - jawOpen, 0.25);
        jawRef.current.scale.y = THREE.MathUtils.lerp(jawRef.current.scale.y, 0.5, 0.25);
      } else {
        // Smoothly close jaw
        jawRef.current.position.y = THREE.MathUtils.lerp(jawRef.current.position.y, -0.4, 0.1);
        jawRef.current.scale.y = THREE.MathUtils.lerp(jawRef.current.scale.y, 1.0, 0.1);
      }
    }

    // 4. Orbiting Suit Rings rotations
    if (orbitalRing1.current) {
      orbitalRing1.current.rotation.y = elapsed * 0.8;
      orbitalRing1.current.rotation.x = elapsed * 0.4;
    }
    if (orbitalRing2.current) {
      orbitalRing2.current.rotation.y = -elapsed * 0.5;
      orbitalRing2.current.rotation.z = elapsed * 0.3;
    }
    if (neckRing.current) {
      neckRing.current.rotation.z = Math.sin(elapsed * 2.0) * 0.1;
    }
  });

  return (
    <group ref={avatarGroup} position={[0, 0.3, 0]}>
      
      {/* ================= LIGHT SOURCES FOR HOLOGRAM GLOW ================= */}
      <pointLight position={[0, 2, 2]} intensity={2.5} color="#00f0ff" />
      <pointLight position={[0, -2, -2]} intensity={1.5} color="#0066ff" />

      {/* ================= 3D AVATAR HEAD STAGE (Nice face details) ================= */}
      <group ref={headGroup}>
        {/* Nice Head Shape base - styled in physical holographic material */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.75, 32, 32]} />
          <meshPhysicalMaterial
            color="#001830"
            transparent={true}
            opacity={0.35}
            roughness={0.15}
            metalness={0.8}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            transmission={0.5}
            thickness={1.2}
          />
        </mesh>

        {/* Nice Chin & Jaw Outline */}
        <mesh position={[0, -0.4, 0.15]} scale={[0.65, 0.3, 0.5]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#002b4d" transparent opacity={0.5} roughness={0.2} />
        </mesh>

        {/* Cyber-mesh brain core (gives tech/holographic look) */}
        <mesh position={[0, 0.15, -0.1]}>
          <sphereGeometry args={[0.42, 16, 16]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe={true}
            transparent={true}
            opacity={0.25}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Nice Structured Hair - Cyber obsidian plates */}
        {/* Front Hair Fringe */}
        <mesh position={[0, 0.65, 0.4]} rotation={[-0.3, 0, 0]} scale={[1.2, 0.2, 0.4]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#020813" roughness={0.6} transparent opacity={0.85} />
        </mesh>
        {/* Top Hair Volume */}
        <mesh position={[0, 0.72, 0]} scale={[1.3, 0.35, 1.25]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshPhysicalMaterial color="#020813" roughness={0.6} transparent opacity={0.9} />
        </mesh>
        {/* Side Hair left/right */}
        <mesh position={[-0.7, 0.35, 0.1]} scale={[0.15, 0.6, 0.6]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#020813" roughness={0.6} transparent opacity={0.9} />
        </mesh>
        <mesh position={[0.7, 0.35, 0.1]} scale={[0.15, 0.6, 0.6]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#020813" roughness={0.6} transparent opacity={0.9} />
        </mesh>

        {/* Nice Nose Definition */}
        <mesh position={[0, 0.02, 0.75]} rotation={[0.2, 0, 0]} scale={[0.12, 0.28, 0.22]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#00355f" transparent opacity={0.6} roughness={0.2} />
        </mesh>

        {/* Nice Human Ears left/right */}
        <mesh position={[-0.8, 0.12, -0.05]} rotation={[0.1, 0, 0.1]} scale={[0.1, 0.22, 0.15]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshPhysicalMaterial color="#002b4d" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.8, 0.12, -0.05]} rotation={[0.1, 0, -0.1]} scale={[0.1, 0.22, 0.15]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshPhysicalMaterial color="#002b4d" transparent opacity={0.5} />
        </mesh>

        {/* Cyber Eye Visor base */}
        <mesh position={[0, 0.15, 0.6]} scale={[1.1, 0.18, 0.25]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color="#00091a"
            emissive="#0066ff"
            emissiveIntensity={0.5}
            transparent={true}
            opacity={0.6}
          />
        </mesh>

        {/* ================= EYE TRACKING SYSTEMS ================= */}
        {/* Left Glowing Pupil */}
        <mesh ref={leftEyeRef} position={[-0.32, 0.15, 0.7]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" blending={THREE.AdditiveBlending} />
        </mesh>
        
        {/* Right Glowing Pupil */}
        <mesh ref={rightEyeRef} position={[0.32, 0.15, 0.7]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" blending={THREE.AdditiveBlending} />
        </mesh>

        {/* ================= PROCEDURAL MOUTH/JAW LIP-SYNC ================= */}
        {/* Upper Static Lip bar */}
        <mesh position={[0, -0.28, 0.65]} scale={[0.32, 0.03, 0.1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#00f0ff" transparent={true} opacity={0.8} />
        </mesh>
        {/* Animated Speaking Jaw/Mouth Mesh */}
        <mesh ref={jawRef} position={[0, -0.4, 0.62]} scale={[0.32, 1.0, 0.1]}>
          <boxGeometry args={[1, 0.05, 1]} />
          <meshPhysicalMaterial
            color="#002244"
            emissive="#00f0ff"
            emissiveIntensity={1.2}
            transparent={true}
            opacity={0.9}
          />
        </mesh>

      </group>

      {/* ================= TECH SUIT NECK & COLLAR ================= */}
      {/* Cybernetic Neck column */}
      <mesh position={[0, -0.9, -0.05]} scale={[0.26, 0.35, 0.26]}>
        <cylinderGeometry args={[1, 1, 1, 16]} />
        <meshPhysicalMaterial
          color="#001122"
          wireframe={true}
          transparent={true}
          opacity={0.4}
        />
      </mesh>

      {/* Glowing Neck stabilizer ring */}
      <mesh ref={neckRing} position={[0, -0.78, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.04, 8, 32]} />
        <meshPhysicalMaterial
          color="#00ffcc"
          emissive="#00ffcc"
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* ================= FUTURISTIC FORMAL TECH SUIT ================= */}
      <group position={[0, -1.5, 0]}>
        
        {/* Wide suit shoulders block (Dark charcoal formal suit color) */}
        <mesh position={[0, 0, 0]} scale={[1.8, 0.5, 0.8]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color="#090e18"
            transparent={true}
            opacity={0.9}
            roughness={0.5}
            metalness={0.7}
          />
        </mesh>

        {/* Outer neon cyber-suit outline edges */}
        <mesh position={[0, 0, 0]} scale={[1.82, 0.51, 0.82]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe={true}
            transparent={true}
            opacity={0.15}
          />
        </mesh>

        {/* White shirt collar Wedges left/right */}
        <mesh position={[-0.2, 0.32, 0.32]} rotation={[0, 0.1, -0.25]} scale={[0.18, 0.15, 0.1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </mesh>
        <mesh position={[0.2, 0.32, 0.32]} rotation={[0, -0.1, 0.25]} scale={[0.18, 0.15, 0.1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </mesh>

        {/* Formal Jacket Left Lapel (Charcoal overlay) */}
        <mesh position={[-0.32, 0.12, 0.42]} rotation={[0, 0.15, -0.3]} scale={[0.2, 0.45, 0.1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#0c1322" roughness={0.4} metalness={0.6} transparent opacity={0.95} />
        </mesh>
        {/* Formal Jacket Right Lapel (Charcoal overlay) */}
        <mesh position={[0.32, 0.12, 0.42]} rotation={[0, -0.15, 0.3]} scale={[0.2, 0.45, 0.1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial color="#0c1322" roughness={0.4} metalness={0.6} transparent opacity={0.95} />
        </mesh>

        {/* Futuristic Glowing Neon-Cyan Tie */}
        <mesh position={[0, 0.05, 0.43]} scale={[0.08, 0.48, 0.02]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={1.5}
            transparent={true}
            opacity={0.95}
          />
        </mesh>

      </group>

      {/* ================= ORBITING SUIT POWER RINGS ================= */}
      {/* Outer energy ring 1 */}
      <mesh ref={orbitalRing1} position={[0, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.5, 0.03, 8, 48]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent={true}
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer energy ring 2 */}
      <mesh ref={orbitalRing2} position={[0, 0, 0]} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[1.75, 0.02, 8, 48]} />
        <meshBasicMaterial
          color="#0066ff"
          transparent={true}
          opacity={0.2}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
