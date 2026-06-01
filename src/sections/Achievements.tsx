// Achievements.tsx - Holographic achievements wall

import { Award, Compass, Sparkles, Terminal } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

interface Achievement {
  title: string;
  category: string;
  description: string;
  metric: string;
}

const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: 'Continuous Project Development',
    category: 'SOFTWARE ARCHITECTURE',
    description: 'Consistently designing, building, and deploying active software codebases, demonstrating continuous coding commitment.',
    metric: 'ACTIVE COMMITMENT'
  },
  {
    title: 'AI-Based Applications',
    category: 'ARTIFICIAL INTELLIGENCE',
    description: 'Fusing machine learning prompts, OpenCV filters, and chatbot contexts to construct smart interactive engines.',
    metric: 'INTELLIGENT MODELS'
  },
  {
    title: 'Full Stack Development Projects',
    category: 'FULL STACK SYSTEMS',
    description: 'Constructing robust UI layouts integrated with Firebase, Supabase, and custom databases to establish secure systems.',
    metric: 'SECURE INTEGRATIONS'
  },
  {
    title: 'Technology Exploration',
    category: 'EMERGING TECHNOLOGY',
    description: 'Aggressively adopting new frameworks, libraries, and dev ecosystems (Three.js, GSAP, Tailwind v4) to build applications.',
    metric: 'STABLE EXPLORATION'
  },
  {
    title: 'Software Engineering Learning Journey',
    category: 'ACADEMIC PATH',
    description: 'Combining rigorous data science theory at Vignan with practical programming algorithms to hone real-world engineering skills.',
    metric: '2028 MILESTONE'
  }
];

export default function Achievements() {
  const handleHover = () => {
    SoundManager.playHover();
  };

  return (
    <div className="flex flex-col h-full max-w-xl text-left select-none relative justify-center px-4">
      
      {/* Sector Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 border border-cyan-500/30 rounded bg-cyan-950/15 text-cyan-400">
          <Award className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-orbitron font-black text-2xl tracking-wider text-hologram-cyan">ACHIEVEMENTS_WALL</h2>
          <p className="text-[9px] text-slate-500 font-fira">SYS_PATH: //SECURE/DATABASE/ACHIEVEMENTS_TELEMETRY</p>
        </div>
      </div>

      {/* Achievements stack */}
      <div className="space-y-3.5 max-h-[380px] overflow-y-auto scrollbar pr-1">
        {ACHIEVEMENTS_DATA.map((ach, index) => (
          <div 
            key={index}
            onMouseEnter={handleHover}
            className="glass-panel p-4 rounded-lg border border-cyan-500/10 hover:border-cyan-400/40 hover:shadow-[0_0_12px_rgba(0,240,255,0.05)] transition-all duration-200 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Top row */}
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-fira text-[9px] text-cyan-500/70 tracking-widest font-bold uppercase">
                {ach.category}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-[8px] font-fira border border-cyan-500/20 text-cyan-400 font-bold uppercase">
                {ach.metric}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-orbitron font-bold text-xs sm:text-sm text-slate-200 mb-1.5">
              {ach.title}
            </h3>

            {/* Description */}
            <p className="text-slate-400 font-light text-[10px] sm:text-[11px] leading-relaxed">
              {ach.description}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}
