// Career.tsx - Futuristic Career Roadmap timeline

import { GitCommit, Star, Play, Award, Milestone } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

interface RoadmapNode {
  stage: string;
  title: string;
  timeline: string;
  description: string;
  status: 'active' | 'pending' | 'future';
}

const ROADMAP_DATA: RoadmapNode[] = [
  {
    stage: 'CURRENT STAGE',
    title: 'AI & DS Student',
    timeline: '2024 - 2028',
    description: 'Mastering AI algorithms, prompt structures, full-stack tools, and database interfaces at Vignan Institute of Tech & Science.',
    status: 'active'
  },
  {
    stage: 'NEXT STAGE',
    title: 'Software Development Intern',
    timeline: '2026 - 2027',
    description: 'Targeting robust internships to solve enterprise-level challenges and build reliable backend endpoints.',
    status: 'pending'
  },
  {
    stage: 'FUTURE STAGE',
    title: 'Full Stack Developer',
    timeline: '2028 - 2030',
    description: 'Architecting scalable web applications, managing continuous pipeline deployments, and configuring cloud clusters.',
    status: 'future'
  },
  {
    stage: 'LONG-TERM GOAL',
    title: 'AI Software Engineer',
    timeline: '2030+',
    description: 'Fusing advanced AI models directly into scalable software products, driving automation and intelligent computation.',
    status: 'future'
  }
];

export default function Career() {
  const handleHover = () => {
    SoundManager.playHover();
  };

  return (
    <div className="flex flex-col h-full max-w-xl text-left select-none relative justify-center px-4">
      
      {/* Sector Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 border border-cyan-500/30 rounded bg-cyan-950/15 text-cyan-400">
          <Milestone className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-orbitron font-black text-2xl tracking-wider text-hologram-cyan">CAREER_ROADMAP</h2>
          <p className="text-[9px] text-slate-500 font-fira">SYS_PATH: //SECURE/DATABASE/GROWTH_SCHEMATIC</p>
        </div>
      </div>

      {/* Timeline nodes */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto scrollbar pr-1">
        {ROADMAP_DATA.map((node, index) => (
          <div 
            key={index}
            onMouseEnter={handleHover}
            className={`glass-panel p-4 rounded-lg border transition-all duration-300 relative ${
              node.status === 'active' 
                ? 'border-cyan-400/40 bg-cyan-950/5 shadow-[0_0_12px_rgba(0,240,255,0.06)]' 
                : 'border-slate-800 bg-transparent'
            }`}
          >
            {/* Status indicators */}
            <div className="absolute top-4 right-4 flex items-center gap-1.5 font-fira text-[8px] uppercase">
              <span className={`h-1.5 w-1.5 rounded-full ${
                node.status === 'active' ? 'bg-cyan-400 animate-ping' :
                node.status === 'pending' ? 'bg-amber-400 animate-pulse' : 'bg-slate-700'
              }`}></span>
              <span style={{ color: node.status === 'active' ? '#00f0ff' : node.status === 'pending' ? '#fbbf24' : '#64748b' }}>
                {node.status}
              </span>
            </div>

            {/* Stage label */}
            <span className="font-fira text-[9px] text-cyan-500/70 tracking-widest font-bold block mb-1">
              {node.stage}
            </span>

            {/* Node Title & Timeline */}
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <h3 className="font-orbitron font-bold text-sm sm:text-base text-slate-200">
                {node.title}
              </h3>
              <span className="font-fira text-[10px] text-slate-500">
                ({node.timeline})
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-400 font-light text-[11px] leading-relaxed">
              {node.description}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}
