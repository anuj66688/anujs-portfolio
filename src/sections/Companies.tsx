// Companies.tsx - Interactive 3D Target Companies cloud using React Three Fiber

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { Building2 } from 'lucide-react';
import * as THREE from 'three';
import { SoundManager } from '../components/SoundManager';

interface CompanyNode {
  name: string;
  x: number;
  y: number;
  z: number;
  size: number;
}

const COMPANIES_DATA: CompanyNode[] = [
  { name: 'Google', x: -1.8, y: 1.2, z: 1.2, size: 1.2 },
  { name: 'Microsoft', x: 1.8, y: 1.2, z: -1.2, size: 1.2 },
  { name: 'Amazon', x: 0, y: -2, z: 1.5, size: 1.1 },
  { name: 'Meta', x: 2, y: -1, z: 1, size: 1.1 },
  { name: 'Netflix', x: -2, y: -1, z: -1, size: 1.1 },
  { name: 'Adobe', x: 1, y: 2, z: -1.5, size: 1.0 },
  { name: 'Salesforce', x: -1, y: 2.2, z: 1.2, size: 1.0 },
  { name: 'Oracle', x: 2.2, y: 0.5, z: -2, size: 1.0 },
  { name: 'IBM', x: -2.2, y: 0.5, z: 2, size: 1.0 },
  { name: 'Zoho', x: 0.5, y: -1.5, z: -2.2, size: 0.9 },
  { name: 'Freshworks', x: -0.5, y: 1.5, z: 2.2, size: 0.9 },
  { name: 'Infosys', x: 1.5, y: -2.2, z: -0.8, size: 0.8 },
  { name: 'TCS', x: -1.5, y: -2.2, z: 0.8, size: 0.8 },
  { name: 'Wipro', x: -0.8, y: -0.5, z: -2.5, size: 0.8 },
  { name: 'Accenture', x: 0.8, y: 0.5, z: 2.5, size: 0.8 },
];

function FloatingCompany({ company }: { company: CompanyNode }) {
  const nodeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState<boolean>(false);

  useFrame((state) => {
    if (!nodeRef.current) return;
    const elapsed = state.clock.getElapsedTime();
    // Gentle orbiting bobbing
    nodeRef.current.position.y = company.y + Math.sin(elapsed * 1.2 + company.x) * 0.08;
    nodeRef.current.position.x = company.x + Math.cos(elapsed * 0.8 + company.y) * 0.06;
  });

  const handlePointerOver = () => {
    setHovered(true);
    SoundManager.playHover();
  };

  return (
    <mesh
      ref={nodeRef}
      position={[company.x, company.y, company.z]}
      onPointerOver={handlePointerOver}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshBasicMaterial color={hovered ? '#00f0ff' : '#0066ff'} transparent opacity={0.6} />

      {/* Floating Company Tag */}
      <Html distanceFactor={6.5} center>
        <div 
          className={`px-2.5 py-1 whitespace-nowrap rounded font-orbitron text-[9px] font-bold tracking-wider cursor-pointer border select-none transition-all duration-200 ${
            hovered 
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 scale-105 shadow-[0_0_10px_rgba(0,240,255,0.4)]' 
              : 'bg-black/75 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          {company.name}
        </div>
      </Html>
    </mesh>
  );
}

export default function Companies() {
  return (
    <div className="flex flex-col h-full max-w-xl text-left select-none relative justify-center px-4">
      
      {/* Sector Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 border border-cyan-500/30 rounded bg-cyan-950/15 text-cyan-400">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-orbitron font-black text-2xl tracking-wider text-hologram-cyan">TARGET_COMPANIES</h2>
          <p className="text-[9px] text-slate-500 font-fira">SYS_PATH: //SECURE/DATABASE/TARGET_ORGANIZATIONS</p>
        </div>
      </div>

      <p className="text-slate-400 font-light text-[11px] leading-relaxed mb-4">
        Aiming to leverage AI engineering, data structures, and full stack workflows at world-class technology organizations.
      </p>

      {/* 3D Company Cloud Canvas */}
      <div className="w-full h-[260px] sm:h-[300px] glass-panel rounded-lg border border-cyan-500/20 overflow-hidden relative">
        <div className="absolute top-2 left-2 z-10 font-fira text-[8px] text-cyan-500/40 select-none bg-black/60 px-2 py-0.5 rounded border border-cyan-500/10">
          SYSTEM_CLOUD // ACTIVE_SPIN
        </div>

        <Canvas camera={{ position: [0, 0, 6.5], fov: 60 }} eventSource={document.getElementById('root') || undefined}>
          <ambientLight intensity={1.5} />
          
          <group>
            {COMPANIES_DATA.map((company, index) => (
              <FloatingCompany key={index} company={company} />
            ))}
          </group>

          <OrbitControls 
            enableZoom={true} 
            enablePan={false} 
            minDistance={3.5} 
            maxDistance={8}
            autoRotate={true}
            autoRotateSpeed={0.8}
          />
        </Canvas>
      </div>

    </div>
  );
}
