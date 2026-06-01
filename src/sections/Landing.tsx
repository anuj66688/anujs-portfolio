// Landing.tsx - Futuristic landing page and intro typing screen

import { useState, useEffect } from 'react';
import { Compass, FileText, Send, Terminal } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

interface LandingProps {
  onNavigate: (section: string) => void;
  onOpenResume: () => void;
}

export default function Landing({ onNavigate, onOpenResume }: LandingProps) {
  const [displayText, setDisplayText] = useState<string>('');
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const roles = ['FULL STACK DEVELOPER', 'AI ENTHUSIAST', 'FUTURE SOFTWARE ENGINEER'];
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [charIndex, setCharIndex] = useState<number>(0);

  // Elegant looping typing effect
  useEffect(() => {
    const activeRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === activeRole.length) {
      // Pause at full word
      typingSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting 
          ? activeRole.substring(0, charIndex - 1)
          : activeRole.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const handleBtnHover = () => {
    SoundManager.playHover();
  };

  const handleBtnClick = (target: string) => {
    SoundManager.playClick();
    onNavigate(target);
  };

  return (
    <div className="flex flex-col justify-center h-full max-w-xl text-left select-none relative px-4">
      {/* OS Grid Anchor Line */}
      <div className="absolute top-0 -left-6 bottom-0 w-[1px] bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent hidden md:block"></div>
      
      {/* System Identification Coordinates */}
      <div className="flex items-center gap-2 mb-4 font-fira text-[10px] text-cyan-500/50">
        <Terminal className="h-3.5 w-3.5" />
        <span>UPLINK_SECTOR: // ANUJ_CORE_MAIN</span>
      </div>

      {/* Main Name Header */}
      <h1 className="font-orbitron font-black text-4xl sm:text-5xl md:text-6xl tracking-wider mb-2 text-hologram-cyan leading-tight leading-none uppercase">
        ANUJ ARUN KUMAR
      </h1>

      {/* Dynamic Typing Title Subhead */}
      <div className="h-8 flex items-center mb-6">
        <span className="font-orbitron font-semibold text-sm sm:text-base md:text-lg tracking-widest text-slate-300">
          {displayText}
        </span>
        <span className="h-5 w-1 bg-cyan-400 ml-1.5 animate-pulse"></span>
      </div>

      {/* Welcome paragraph text */}
      <p className="text-slate-400 font-light text-xs sm:text-sm leading-relaxed mb-10 max-w-md">
        B.Tech Artificial Intelligence & Data Science student at Vignan Institute of Technology and Science. 
        Creating custom-engineered full stack projects, smart neural models, and high-performance software modules.
      </p>

      {/* Call to action buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        
        {/* Explore Button */}
        <button
          onClick={() => handleBtnClick('about')}
          onMouseEnter={handleBtnHover}
          className="flex items-center justify-center gap-2.5 px-6 py-3 border border-cyan-400 hover:border-cyan-300 rounded bg-cyan-950/10 hover:bg-cyan-500/20 text-cyan-400 font-orbitron font-bold text-xs tracking-widest cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transform hover:-translate-y-0.5"
        >
          <Compass className="h-4 w-4" />
          EXPLORE SYSTEM
        </button>

        {/* Download Resume Button */}
        <button
          onClick={() => {
            SoundManager.playClick();
            onOpenResume();
          }}
          onMouseEnter={handleBtnHover}
          className="flex items-center justify-center gap-2.5 px-6 py-3 border border-blue-500/40 hover:border-blue-400 rounded bg-blue-950/10 hover:bg-blue-500/20 text-blue-400 font-orbitron font-bold text-xs tracking-widest cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,102,255,0.3)] transform hover:-translate-y-0.5"
        >
          <FileText className="h-4 w-4" />
          SYSTEM_RESUME
        </button>

        {/* Contact Me Button */}
        <button
          onClick={() => handleBtnClick('contact')}
          onMouseEnter={handleBtnHover}
          className="flex items-center justify-center gap-2.5 px-6 py-3 border border-slate-700 hover:border-cyan-500/50 rounded bg-slate-900/40 hover:bg-cyan-950/20 text-slate-300 hover:text-cyan-400 font-orbitron font-bold text-xs tracking-widest cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <Send className="h-4 w-4" />
          TRANSMIT SIGNAL
        </button>
      </div>

    </div>
  );
}
