// Dashboard.tsx - System OS Interface HUD, Header, Footer, and Status Bars

import React, { useState, useEffect, useRef } from 'react';
import { Shield, Cpu, Wifi, Volume2, VolumeX, Database, HelpCircle } from 'lucide-react';
import { SoundManager } from './SoundManager';
import { VoiceEngine } from './VoiceEngine';

interface DashboardProps {
  isMuted: boolean;
  onMuteToggle: (muted: boolean) => void;
  isSpeaking: boolean;
  onOpenHelp: () => void;
  terminalCommandCount: number;
}

export default function Dashboard({
  isMuted,
  onMuteToggle,
  isSpeaking,
  onOpenHelp,
  terminalCommandCount
}: DashboardProps) {
  const [time, setTime] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');
  const [cpuLoad, setCpuLoad] = useState<number>(24);
  const [memLoad, setMemLoad] = useState<number>(42);
  const visualizerCanvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Live Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toTimeString().split(' ')[0]);
      setDateStr(now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Live simulated metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(prev => {
        const change = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(12, Math.min(88, prev + change));
      });
      setMemLoad(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(38, Math.min(65, prev + change));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Voice Visualizer Animation
  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barCount = 14;
      const spacing = 3;
      const barWidth = (canvas.width - spacing * (barCount - 1)) / barCount;

      for (let i = 0; i < barCount; i++) {
        // Compute procedural frequency heights depending on speaking state
        let height = 3;
        if (isSpeaking) {
          // Generate active vocal wavelengths
          const seed = Date.now() * 0.007 + i;
          height = Math.max(3, Math.abs(Math.sin(seed)) * canvas.height * 0.85);
        } else {
          // Ambient static noise hum
          const seed = Date.now() * 0.001 + i;
          height = Math.max(2, Math.abs(Math.sin(seed * 5)) * 4);
        }

        ctx.fillStyle = '#00f0ff';
        // Add a slight gradient glow
        const y = canvas.height - height;
        ctx.fillRect(i * (barWidth + spacing), y, barWidth, height);
      }
      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isSpeaking]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    onMuteToggle(nextMuted);
    SoundManager.setMute(nextMuted);
    VoiceEngine.setMute(nextMuted);
    if (!nextMuted) {
      SoundManager.playClick();
    }
  };

  return (
    <>
      {/* ================= HEADERHUD ================= */}
      <header className="absolute top-0 left-0 right-0 h-16 z-40 glass-panel border-t-0 border-x-0 flex items-center justify-between px-6 select-none">
        
        {/* Left Side: System identity */}
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center h-10 w-10 border border-cyan-500/30 rounded bg-cyan-950/20 glow-point">
            <Cpu className="h-5 w-5 text-cyan-400" />
            <div className="absolute -inset-0.5 border border-cyan-400/20 rounded animate-ping pointer-events-none" style={{ animationDuration: '3s' }}></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-orbitron font-bold text-xs tracking-widest text-cyan-400">ANUJ_AI_OS</span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-[9px] border border-cyan-500/30 font-fira text-cyan-400">v4.2-STABLE</span>
            </div>
            <p className="text-[10px] text-slate-500 font-fira tracking-tight">CORE_LINK // VIGNAN_INSTITUTE_OF_TECH_&_SCIENCE</p>
          </div>
        </div>

        {/* Center Diagnostics HUD (Desktop Only) */}
        <div className="hidden lg:flex items-center gap-8 font-fira text-[11px] text-slate-400">
          <div className="flex items-center gap-2 border-r border-slate-800 pr-6">
            <Shield className="h-3.5 w-3.5 text-cyan-400" />
            <span>SYS_INTEGRITY: <span className="text-cyan-400">98.9%</span></span>
          </div>

          <div className="flex items-center gap-2 border-r border-slate-800 pr-6">
            <Database className="h-3.5 w-3.5 text-blue-400" />
            <span>CPU_LOAD: <span className="text-cyan-400 w-8 inline-block text-right">{cpuLoad}%</span></span>
            <div className="w-12 h-1.5 bg-slate-900 border border-cyan-500/20 rounded-sm overflow-hidden">
              <div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${cpuLoad}%` }}></div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-r border-slate-800 pr-6">
            <span>MEM_USAGE: <span className="text-cyan-400 w-8 inline-block text-right">{memLoad}%</span></span>
            <div className="w-12 h-1.5 bg-slate-900 border border-cyan-500/20 rounded-sm overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${memLoad}%` }}></div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Wifi className="h-3.5 w-3.5 text-emerald-400" />
            <span>BEAM_LINK: <span className="text-emerald-400 uppercase">secure</span></span>
          </div>
        </div>

        {/* Right Side: Clock and Help */}
        <div className="flex items-center gap-6">
          {/* Help Button */}
          <button 
            onClick={() => {
              SoundManager.playClick();
              onOpenHelp();
            }}
            className="p-1.5 border border-cyan-500/30 rounded bg-cyan-950/10 hover:border-cyan-400 hover:bg-cyan-500/10 text-cyan-400 transition-all duration-200"
            title="Console Helper Manual"
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          {/* Clock */}
          <div className="text-right">
            <div className="font-orbitron font-semibold text-sm tracking-widest text-cyan-400">{time}</div>
            <div className="text-[9px] text-slate-500 tracking-wider font-fira">{dateStr}</div>
          </div>
        </div>

      </header>

      {/* ================= FOOTER STATUS HUD ================= */}
      <footer className="absolute bottom-0 left-0 right-0 h-10 z-40 glass-panel border-b-0 border-x-0 flex items-center justify-between px-6 text-[10px] font-fira text-slate-500 select-none">
        
        {/* Left Side: Diagnostics and Logged Commands */}
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            NEURAL_CONNECT: ACTIVE
          </span>
          <span className="hidden md:inline border-l border-slate-800 pl-6">
            CMD_TRANSITIONS: <span className="text-cyan-400">{terminalCommandCount}</span>
          </span>
          <span className="hidden md:inline border-l border-slate-800 pl-6">
            SPEECH_DECODER: {isSpeaking ? <span className="text-cyan-400 animate-pulse">STREAMING...</span> : <span className="text-slate-600">IDLE</span>}
          </span>
        </div>

        {/* Center: Audio Waveform Visualizer */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[9px] tracking-widest text-cyan-500/70">VOICE_FREQ:</span>
          <canvas
            ref={visualizerCanvasRef}
            width={120}
            height={16}
            className="w-[120px] h-[16px] opacity-80"
          />
        </div>

        {/* Right Side: Global Sound Switcher */}
        <div className="flex items-center gap-2">
          <span className="hidden md:inline">SYSTEM_AUDIO:</span>
          <button
            onClick={handleToggleMute}
            className={`flex items-center gap-1.5 px-2 py-0.5 border rounded transition-all duration-200 cursor-pointer ${
              isMuted 
                ? 'border-red-500/40 bg-red-950/10 text-red-400 hover:bg-red-500/20' 
                : 'border-cyan-500/40 bg-cyan-950/10 text-cyan-400 hover:bg-cyan-500/20'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3 w-3" />
                <span className="text-[9px]">MUTED</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3 w-3 animate-bounce" style={{ animationDuration: '2s' }} />
                <span className="text-[9px]">ONLINE</span>
              </>
            )}
          </button>
        </div>

      </footer>
    </>
  );
}
