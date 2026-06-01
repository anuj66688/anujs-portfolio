// Skills.tsx - Interactive 3D Skill Galaxy inside a contained Canvas with CSS 3D floating nodes

import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Brain, Cpu, Database, Layout, PenTool, Sparkles } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

interface SkillItem {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'ai' | 'tools';
  color: string;
  icon: React.ReactNode;
  level: string;
  x: number;
  y: number;
  z: number;
}

const SKILLS_DATA: SkillItem[] = [
  // Programming Languages
  { name: 'Python', category: 'languages', color: '#ffd343', icon: <Cpu className="h-4 w-4" />, level: 'Advanced', x: -2, y: 1.5, z: -1 },
  { name: 'Java', category: 'languages', color: '#e76f51', icon: <Cpu className="h-4 w-4" />, level: 'Intermediate', x: 2, y: -1, z: 1.5 },
  { name: 'C', category: 'languages', color: '#64dfdf', icon: <Cpu className="h-4 w-4" />, level: 'Academic Core', x: -1.5, y: -2, z: 2 },

  // Frontend
  { name: 'HTML', category: 'frontend', color: '#e34c26', icon: <Layout className="h-4 w-4" />, level: 'Expert', x: 2.2, y: 1.8, z: -0.5 },
  { name: 'CSS', category: 'frontend', color: '#264de4', icon: <Layout className="h-4 w-4" />, level: 'Expert', x: 3, y: 0.2, z: -1.5 },
  { name: 'JavaScript', category: 'frontend', color: '#f7df1e', icon: <Layout className="h-4 w-4" />, level: 'Advanced', x: 1.2, y: 2.5, z: 1 },

  // Backend & Databases
  { name: 'Firebase', category: 'backend', color: '#ffca28', icon: <Database className="h-4 w-4" />, level: 'Advanced', x: -2.8, y: -0.5, z: -2 },
  { name: 'Supabase', category: 'backend', color: '#3ecf8e', icon: <Database className="h-4 w-4" />, level: 'Advanced', x: -1.8, y: 2.2, z: -2.5 },
  { name: 'SQL', category: 'backend', color: '#00758f', icon: <Database className="h-4 w-4" />, level: 'Intermediate', x: 0.2, y: -2.8, z: -1 },

  // AI Skills
  { name: 'Prompt Eng.', category: 'ai', color: '#a29bfe', icon: <Brain className="h-4 w-4" />, level: 'Advanced Core', x: 0.5, y: 1.5, z: 3 },
  { name: 'AI Fund.', category: 'ai', color: '#d63031', icon: <Brain className="h-4 w-4" />, level: 'Strong Core', x: -2.5, y: -1.8, z: -0.8 },
  { name: 'Chatbots', category: 'ai', color: '#e84393', icon: <Brain className="h-4 w-4" />, level: 'Practical', x: -0.8, y: 0.2, z: 2.8 },

  // Tools
  { name: 'VS Code', category: 'tools', color: '#007acc', icon: <PenTool className="h-4 w-4" />, level: 'Primary Editor', x: 2.5, y: -2.2, z: -1.2 },
  { name: 'Antigravity', category: 'tools', color: '#00f0ff', icon: <PenTool className="h-4 w-4" />, level: 'AI Dev Pair', x: 0, y: -0.5, z: -3 },
];

function InteractiveNode({ skill, onSelect, active }: { skill: SkillItem; onSelect: (s: SkillItem) => void; active: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState<boolean>(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsed = state.clock.getElapsedTime();
    
    // Ambient floating bobbing
    meshRef.current.position.y = skill.y + Math.sin(elapsed * 1.5 + skill.x) * 0.12;
    meshRef.current.position.x = skill.x + Math.cos(elapsed * 1.0 + skill.y) * 0.08;
    meshRef.current.position.z = skill.z + Math.sin(elapsed * 1.2 + skill.z) * 0.08;

    // Fast rotation of halos
    meshRef.current.rotation.y = elapsed * (hovered ? 2.5 : 0.8);
  });

  const handlePointerOver = () => {
    setHovered(true);
    SoundManager.playHover();
  };

  const handlePointerOut = () => {
    setHovered(false);
  };

  const handleClick = () => {
    SoundManager.playClick();
    onSelect(skill);
  };

  return (
    <mesh
      ref={meshRef}
      position={[skill.x, skill.y, skill.z]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <sphereGeometry args={[active ? 0.35 : hovered ? 0.3 : 0.22, 16, 16]} />
      <meshPhysicalMaterial
        color={skill.color}
        emissive={skill.color}
        emissiveIntensity={hovered || active ? 2.0 : 0.8}
        roughness={0.1}
        metalness={0.9}
        transparent
        opacity={0.8}
      />
      {/* Halo shell */}
      <mesh>
        <sphereGeometry args={[active ? 0.45 : hovered ? 0.38 : 0.28, 8, 8]} />
        <meshBasicMaterial
          color={skill.color}
          wireframe
          transparent
          opacity={hovered || active ? 0.4 : 0.15}
        />
      </mesh>

      {/* Floating 3D HTML labels */}
      <Html distanceFactor={6} center>
        <div 
          onClick={handleClick}
          className={`px-2 py-0.5 whitespace-nowrap rounded border text-[9px] font-orbitron font-semibold cursor-pointer tracking-wider select-none shadow-[0_0_8px_rgba(0,0,0,0.8)] transition-all duration-200 ${
            active 
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 scale-110 shadow-[0_0_12px_rgba(0,240,255,0.4)]' 
              : hovered 
                ? 'bg-slate-900 border-slate-300 text-white scale-105' 
                : 'bg-black/80 border-cyan-500/20 text-slate-400'
          }`}
        >
          {skill.name}
        </div>
      </Html>
    </mesh>
  );
}

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS_DATA[SKILLS_DATA.length - 1]); // default Antigravity

  return (
    <div className="flex flex-col md:flex-row h-full max-w-4xl select-none px-4 items-center justify-center gap-6">
      
      {/* Left side panel: interactive 3D Galaxy Canvas */}
      <div className="w-full md:w-3/5 h-[280px] md:h-[400px] glass-panel rounded-lg border-glow-cyan overflow-hidden relative">
        
        {/* Helper overlay */}
        <div className="absolute top-2 left-2 z-10 font-fira text-[9px] text-cyan-500/50 flex items-center gap-1 bg-black/60 px-2 py-1 rounded border border-cyan-500/10">
          <Sparkles className="h-3 w-3 animate-spin" style={{ animationDuration: '4s' }} />
          <span>DRAG TO ROTATE // CLICK NODES TO SCAN</span>
        </div>

        <Canvas camera={{ position: [0, 0, 7.5], fov: 60 }} eventSource={document.getElementById('root') || undefined}>
          <ambientLight intensity={1.5} />
          <pointLight position={[5, 5, 5]} intensity={2.0} color="#00f0ff" />
          
          <group>
            {SKILLS_DATA.map((skill, index) => (
              <InteractiveNode
                key={index}
                skill={skill}
                active={selectedSkill.name === skill.name}
                onSelect={(s) => setSelectedSkill(s)}
              />
            ))}
          </group>
          
          <OrbitControls 
            enableZoom={true} 
            enablePan={false} 
            minDistance={4} 
            maxDistance={12}
            autoRotate={true}
            autoRotateSpeed={0.35}
          />
        </Canvas>
      </div>

      {/* Right side panel: detailed Holographic skill readout */}
      <div className="w-full md:w-2/5 glass-panel rounded-lg p-5 border border-cyan-500/20 text-left flex flex-col justify-between self-stretch">
        
        <div>
          <div className="flex items-center gap-2 font-fira text-[10px] text-cyan-500/50 mb-3 border-b border-cyan-500/10 pb-2">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            <span>NEURAL_NODE_DECODER // ACTIVE</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div 
              className="p-2.5 rounded border border-cyan-500/30 glow-point"
              style={{ color: selectedSkill.color, backgroundColor: `${selectedSkill.color}15`, borderColor: `${selectedSkill.color}40` }}
            >
              {selectedSkill.icon}
            </div>
            <div>
              <h3 className="font-orbitron font-black text-xl tracking-wider text-slate-100 uppercase leading-none">
                {selectedSkill.name}
              </h3>
              <span className="text-[10px] font-fira tracking-widest uppercase mt-1 inline-block" style={{ color: selectedSkill.color }}>
                {selectedSkill.category}
              </span>
            </div>
          </div>

          {/* Level / Status */}
          <div className="space-y-4 text-xs font-sans text-slate-300">
            <div>
              <span className="text-slate-500 font-fira text-[10px] block mb-1">SKILL_COMPLEXITY_INDEX</span>
              <div className="flex items-center gap-3">
                <span className="font-orbitron font-bold text-sm text-cyan-400">{selectedSkill.level}</span>
                <div className="flex-1 h-2 bg-slate-900 border border-cyan-500/20 rounded overflow-hidden p-0.5">
                  <div 
                    className="h-full rounded-sm transition-all duration-500 shadow-[0_0_8px_rgba(0,240,255,0.4)]"
                    style={{ 
                      width: selectedSkill.level.includes('Expert') ? '100%' : selectedSkill.level.includes('Advanced') ? '85%' : '65%',
                      backgroundColor: selectedSkill.color 
                    }}
                  ></div>
                </div>
              </div>
            </div>

            <p className="text-slate-400 font-light text-[11px] leading-relaxed">
              Successfully integrated {selectedSkill.name} into various projects. Utilizing modern development environments to achieve performance and robust application builds.
            </p>
          </div>
        </div>

        <div className="border-t border-cyan-500/10 pt-4 mt-6 text-[9px] font-fira text-slate-500 flex justify-between">
          <span>UPLINK_STATUS: STABLE</span>
          <span>TELEMETRY: RESOLVED</span>
        </div>

      </div>

    </div>
  );
}
