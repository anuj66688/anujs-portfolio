// About.tsx - Dossier file view showing Anuj Arun Kumar biography data

import React from 'react';
import { User, Award, BookOpen, GraduationCap } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

export default function About() {
  const handleHover = () => {
    SoundManager.playHover();
  };

  return (
    <div className="flex flex-col h-full max-w-xl text-left select-none relative justify-center px-4">
      
      {/* Dossier Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 border border-cyan-500/30 rounded bg-cyan-950/15 text-cyan-400">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-orbitron font-black text-2xl tracking-wider text-hologram-cyan">BIOGRAPHY_DOSSIER</h2>
          <p className="text-[9px] text-slate-500 font-fira">SYS_PATH: //SECURE/DATABASE/ANUJ_ARUN_KUMAR.LOG</p>
        </div>
      </div>

      {/* Main glass card dossier containing bio paragraphs */}
      <div 
        className="glass-panel p-6 rounded-lg border-l-2 border-l-cyan-400 relative overflow-hidden"
        onMouseEnter={handleHover}
      >
        {/* Hologram visual scanline grid overlay */}
        <div className="absolute top-0 right-0 p-2 font-fira text-[9px] text-cyan-500/40 select-none border-b border-l border-cyan-500/10 rounded-bl bg-cyan-950/5">
          CLASS: ACTIVE_DS_STUDENT
        </div>

        <div className="space-y-4 font-sans text-[12px] sm:text-sm text-slate-300 leading-relaxed font-light">
          <p>
            I am a passionate <span className="text-cyan-400 font-medium">Artificial Intelligence and Data Science</span> student focused on developing intelligent applications, full-stack systems, and AI-powered solutions.
          </p>
          <p>
            I enjoy solving real-world problems using technology and continuously explore emerging technologies in software development, artificial intelligence, and automation.
          </p>
          <p>
            My goal is to become a highly skilled software engineer capable of building scalable products that impact millions of users.
          </p>
        </div>

        {/* Dynamic decorative radar line */}
        <div className="mt-6 pt-4 border-t border-cyan-500/10 flex flex-wrap gap-4 text-[10px] font-fira text-slate-400">
          <div className="flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
            <span>GRAD: <span className="text-cyan-300">2028</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-blue-400" />
            <span>INSTITUTE: <span className="text-cyan-300">VIGNAN_ITS</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-emerald-400" />
            <span>GPA: <span className="text-emerald-400">EXCELLENT</span></span>
          </div>
        </div>
      </div>
      
    </div>
  );
}
