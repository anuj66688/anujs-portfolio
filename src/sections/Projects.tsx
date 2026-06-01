// Projects.tsx - Interactive Holographic Projects Matrix with simulated live execution console

import React, { useState } from 'react';
import { Layers, Terminal, Sparkles, Video, Play, ExternalLink, Cpu, X } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  visualizerType: 'matrix' | 'waves' | 'bars' | 'circles' | 'grid';
  status: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'p1',
    title: 'Jarvis AI Assistant',
    description: 'An intelligent voice-controlled assistant capable of automating tasks, responding to commands, and improving productivity through AI-powered interactions.',
    tech: ['Python', 'SpeechRecognition', 'OpenAI API', 'Speech Synthesis'],
    features: ['Voice commands automation', 'Local OS script scheduling', 'Intelligent search heuristics'],
    visualizerType: 'waves',
    status: 'OPTIMIZED'
  },
  {
    id: 'p2',
    title: 'AI Chatbot',
    description: 'A conversational AI system capable of answering questions and assisting users through natural language interaction.',
    tech: ['React.js', 'Node.js', 'Supabase', 'NLP Engine'],
    features: ['Contextual long-term memory', 'Natural language command binding', 'Instant socket sync'],
    visualizerType: 'matrix',
    status: 'ONLINE'
  },
  {
    id: 'p3',
    title: 'Skill Exchange Platform',
    description: 'A collaborative platform where users can exchange knowledge and skills with others in the community.',
    tech: ['React.js', 'Firebase', 'Tailwind CSS', 'WebRTC'],
    features: ['Real-time audio chat slots', 'Skill matching recommendations', 'Interactive shared boards'],
    visualizerType: 'grid',
    status: 'ACTIVE'
  },
  {
    id: 'p4',
    title: 'Smart Attendance System',
    description: 'An attendance management solution using facial recognition technology for automated student tracking.',
    tech: ['Python', 'OpenCV', 'Face Recognition', 'SQLite'],
    features: ['High-accuracy video scans', 'Live telemetry exports', 'Automated anti-spoof checks'],
    visualizerType: 'bars',
    status: 'SECURE'
  },
  {
    id: 'p5',
    title: 'AI Trip Planner',
    description: 'An AI-powered travel planning platform that generates personalized itineraries based on user preferences.',
    tech: ['TypeScript', 'Next.js', 'Google Maps API', 'AI Generator'],
    features: ['Dynamic route maps', 'Budget calculation matrices', 'Weather tracking forecasts'],
    visualizerType: 'circles',
    status: 'COMPILED'
  }
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [demoLogLines, setDemoLogLines] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);

  const handleCardHover = () => {
    SoundManager.playHover();
  };

  const handleOpenDemo = (project: Project) => {
    SoundManager.playClick();
    setActiveProject(project);
    setIsCompiling(true);
    setDemoLogLines(['INITIALIZING EMULATOR...', 'MOUNTING NEURAL STORAGE FILES...', 'UPLINK RESOLVED.']);

    // Simulate tech compiler build logs
    const compileLogs = [
      `LOADING ENGINE: ${project.title.toUpperCase()}...`,
      'RESOLVING LIBRARIES...',
      'CONNECTING COMPILERS...',
      'ALLOCATING GPU CORES FOR 3D HUD RENDER...',
      `TELEMETRY LINK: SECURE [v2.01]`,
      'SYSTEM COMPILED SUCCESSFULLY.',
      'LAUNCHING INTERACTIVE SIMULATOR...'
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < compileLogs.length) {
        setDemoLogLines(prev => [...prev, compileLogs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setIsCompiling(false);
      }
    }, 400);
  };

  const handleCloseDemo = () => {
    SoundManager.playClick();
    setActiveProject(null);
    setDemoLogLines([]);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl text-left select-none px-4 justify-center relative">
      
      {/* Sector Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 border border-cyan-500/30 rounded bg-cyan-950/15 text-cyan-400">
          <Layers className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-orbitron font-black text-2xl tracking-wider text-hologram-cyan">PROJECTS_MATRIX</h2>
          <p className="text-[9px] text-slate-500 font-fira">SYS_PATH: //SECURE/DATABASE/PROJECTS_DIRECTORY</p>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[420px] overflow-y-auto scrollbar pr-1">
        {PROJECTS_DATA.map((project) => (
          <div
            key={project.id}
            onMouseEnter={handleCardHover}
            className="glass-panel p-5 rounded-lg border border-cyan-500/10 hover:border-cyan-400/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all duration-300 flex flex-col justify-between"
          >
            
            {/* Upper: Visualizer Preview Screen & Info */}
            <div>
              {/* Simulated Tech visualizer screen */}
              <div className="w-full h-24 bg-black/60 rounded border border-cyan-500/15 mb-4 relative overflow-hidden flex items-center justify-center dashboard-grid-pattern">
                {/* Visualizer animation details */}
                {project.visualizerType === 'waves' && (
                  <div className="flex gap-1 items-end h-8">
                    {[1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, 5].map((h, i) => (
                      <div 
                        key={i} 
                        className="w-1 bg-cyan-400 animate-pulse" 
                        style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s`, animationDuration: '0.8s' }}
                      ></div>
                    ))}
                  </div>
                )}
                {project.visualizerType === 'matrix' && (
                  <div className="font-fira text-[9px] text-emerald-400/70 select-none animate-pulse text-center">
                    01010110 11010001 01101011<br/>
                    SYSTEM_AI_CONNECT_ONLINE<br/>
                    00101001 01100110 01100111
                  </div>
                )}
                {project.visualizerType === 'grid' && (
                  <div className="w-10 h-10 border border-dashed border-cyan-500/40 rounded-full animate-spin flex items-center justify-center" style={{ animationDuration: '8s' }}>
                    <div className="w-6 h-6 border border-cyan-400/50 rounded-full animate-pulse"></div>
                  </div>
                )}
                {project.visualizerType === 'bars' && (
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((h, i) => (
                      <div key={i} className="w-3 h-8 bg-slate-900 border border-blue-500/20 p-0.5 rounded-sm">
                        <div className="w-full h-full bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                      </div>
                    ))}
                  </div>
                )}
                {project.visualizerType === 'circles' && (
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <div className="absolute inset-0 border border-cyan-400/40 rounded-full animate-ping" style={{ animationDuration: '2.5s' }}></div>
                    <div className="w-4 h-4 bg-cyan-400 rounded-full glow-point"></div>
                  </div>
                )}
                
                {/* Tech Badge Tag */}
                <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-cyan-500/10 text-[8px] font-fira border border-cyan-500/30 text-cyan-400 font-bold uppercase">
                  {project.status}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-orbitron font-bold text-base text-slate-100 mb-1.5 tracking-wide">
                {project.title}
              </h3>
              
              {/* Description */}
              <p className="text-slate-400 font-light text-[11px] leading-relaxed mb-4">
                {project.description}
              </p>
            </div>

            {/* Lower: Badges and Play Button */}
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="px-1.5 py-0.5 bg-slate-900 border border-cyan-500/10 text-[9px] font-fira text-cyan-400/70 rounded">
                    {t}
                  </span>
                ))}
              </div>

              {/* Button */}
              <button
                onClick={() => handleOpenDemo(project)}
                className="w-full flex items-center justify-center gap-1.5 px-4 py-2 border border-cyan-500/30 hover:border-cyan-400 rounded bg-cyan-950/10 hover:bg-cyan-500/10 text-cyan-400 font-orbitron font-bold text-[10px] tracking-widest cursor-pointer transition-all duration-200"
              >
                <Play className="h-3 w-3" />
                RUN PROJECT DEMO
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* ================= SIMULATOR RUN MODAL ================= */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-[#050811]/90 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="w-full max-w-lg glass-panel border-glow-cyan p-6 rounded-lg relative overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10 mb-4 flex-shrink-0">
              <div className="flex items-center gap-2 text-cyan-400 font-orbitron font-bold text-xs tracking-wider">
                <Terminal className="h-4 w-4" />
                <span>JARVIS_SIMULATOR_OS: {activeProject.title.toUpperCase()}</span>
              </div>
              <button
                onClick={handleCloseDemo}
                className="p-1 border border-cyan-500/20 hover:border-red-500 rounded bg-cyan-950/10 text-slate-400 hover:text-red-400 transition-all duration-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Compiler Console Logs */}
            <div className="flex-1 bg-black/60 border border-cyan-500/10 rounded p-4 font-fira text-[10px] text-cyan-400 overflow-y-auto mb-4 min-h-[140px] max-h-[220px] scrollbar space-y-1">
              {demoLogLines.map((line, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-cyan-500/50">❯</span>
                  <span className={line.includes('SUCCESS') || line.includes('RESOLVED') ? 'text-emerald-400 font-semibold' : ''}>{line}</span>
                </div>
              ))}
            </div>

            {/* Interactive Simulation Dashboard (Only renders when compilation completes) */}
            {!isCompiling && (
              <div className="p-4 bg-cyan-950/10 border border-cyan-400/30 rounded flex flex-col gap-3 flex-shrink-0 select-none animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-cyan-500/70 font-fira tracking-widest font-bold">SIMULATION INTERACTIVE</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>

                <div className="font-orbitron font-black text-sm text-slate-100">
                  {activeProject.title} Core Online
                </div>

                <ul className="text-slate-300 font-light text-[11px] space-y-1.5 list-disc pl-4 font-sans">
                  {activeProject.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>

                <div className="flex justify-between border-t border-cyan-500/10 pt-3 mt-1 text-[9px] font-fira text-slate-400">
                  <span>LATENCY: 4.2ms</span>
                  <span>CPU_RECLAIM: SECURE</span>
                </div>
              </div>
            )}

            {isCompiling && (
              <div className="flex justify-center items-center py-8 text-cyan-400 font-orbitron font-semibold text-xs tracking-wider animate-pulse flex-shrink-0">
                <Cpu className="h-4 w-4 animate-spin mr-2" />
                NEURAL CONVERGENCE IN PROGRESS...
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
