// BootScreen.tsx - Holographic JARVIS OS Startup sequence loader

import { useState, useEffect } from 'react';
import { Power, Terminal as TermIcon, ShieldAlert } from 'lucide-react';
import { SoundManager } from './SoundManager';
import { VoiceEngine } from './VoiceEngine';

interface BootScreenProps {
  onBootComplete: () => void;
}

export default function BootScreen({ onBootComplete }: BootScreenProps) {
  const [progress, setProgress] = useState<number>(0);
  const [bootStatus, setBootStatus] = useState<string>('INITIALIZING BOOT CORE...');
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);
  const [isReady, setIsReady] = useState<boolean>(false);

  const logs = [
    'CONNECTING TO SYSTEM HOST...',
    'ESTABLISHING HOLOGRAPHIC UPLINK...',
    'RESOLVING THREE.JS GRAPHICS MATRICES...',
    'LOADING NEURAL NETWORKS [AI_DS_CORE]...',
    'SCANNING PERIPHERALS & SPEECH DECODERS...',
    'SYNAPSE SYNCHRONIZATION: 100% SECURE.',
    'ANUJ_AI_OS CORE v4.2 INITIALIZATION SUCCESSFUL.'
  ];

  // Simulated system telemetry load
  useEffect(() => {
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < logs.length) {
        setTelemetryLogs(prev => [...prev, logs[logIndex]]);
        setBootStatus(logs[logIndex]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 450);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsReady(true);
          setBootStatus('SYSTEM READY // PRESS POWER TO SYNC');
          return 100;
        }
        // Slightly random increments
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, prev + increment);
      });
    }, 180);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, []);

  const handleSystemStart = () => {
    SoundManager.setMute(false);
    VoiceEngine.setMute(false);
    
    // Play system boot synthesizer sweep
    SoundManager.playBoot();
    
    // Transition to the main portfolio
    onBootComplete();

    // Trigger welcoming AI speech greeting
    setTimeout(() => {
      VoiceEngine.speakSection('intro');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050811] flex flex-col items-center justify-center p-6 select-none font-fira dashboard-grid-pattern overflow-hidden">
      
      {/* Background Hologram circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] border border-cyan-500/10 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '6s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] border border-blue-500/5 rounded-full animate-pulse pointer-events-none" style={{ animationDuration: '4s' }}></div>

      <div className="w-full max-w-xl glass-panel p-8 rounded-lg border-glow-cyan flex flex-col relative overflow-hidden scanline">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400"></div>

        {/* HUD Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 border-2 border-cyan-400 rounded-full flex items-center justify-center glow-point relative mb-4">
            <TermIcon className="h-8 w-8 text-cyan-400 animate-pulse" />
            <div className="absolute inset-1 border border-cyan-500/30 rounded-full border-dashed animate-spin" style={{ animationDuration: '10s' }}></div>
          </div>
          <h1 className="font-orbitron font-black text-2xl tracking-widest text-hologram-cyan">JARVIS_OS_v4.2</h1>
          <p className="text-[10px] text-cyan-500/70 uppercase tracking-widest mt-1">Anuj Arun Kumar Neural Node</p>
        </div>

        {/* Telemetry Console Printout */}
        <div className="w-full h-36 bg-black/50 border border-cyan-500/10 rounded p-4 mb-6 font-fira text-[10px] text-cyan-400 overflow-y-auto space-y-1 scrollbar select-none">
          <div className="flex gap-2 text-slate-500">
            <span>[SYS_LOG]</span>
            <span>BOOTSTRAP COMMENCING</span>
          </div>
          {telemetryLogs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-cyan-500/60">❯</span>
              <span className={index === logs.length - 1 ? "text-emerald-400 font-semibold" : ""}>{log}</span>
            </div>
          ))}
        </div>

        {/* Loading Progress Bar */}
        <div className="w-full mb-8">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-fira">
            <span className="text-[10px] truncate max-w-[280px]">{bootStatus}</span>
            <span className="text-cyan-400 font-semibold font-orbitron">{progress}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-950 border border-cyan-500/20 rounded overflow-hidden p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-sm transition-all duration-200 shadow-[0_0_8px_rgba(0,240,255,0.4)]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Power Activation Button */}
        <div className="flex justify-center">
          {isReady ? (
            <button
              onClick={handleSystemStart}
              className="flex items-center gap-3 px-8 py-3 bg-cyan-950/20 hover:bg-cyan-500/20 border border-cyan-400 text-cyan-400 font-orbitron font-bold text-sm tracking-widest rounded-lg cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.2)] hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transform hover:scale-105 active:scale-95 animate-pulse"
            >
              <Power className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: '3s' }} />
              ACTIVATE NEURAL SYNC
            </button>
          ) : (
            <div className="flex items-center gap-2 text-slate-500 text-xs">
              <span className="h-2 w-2 bg-amber-400 rounded-full animate-ping"></span>
              SECURE DECODER VERIFICATION IN PROGRESS...
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
