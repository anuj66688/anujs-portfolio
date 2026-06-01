// App.tsx - Main JARVIS AI Operating System Dashboard Portal

import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, User, Layers, Milestone, Award, Building2, Radio, FileText, X } from 'lucide-react';

import BootScreen from './components/BootScreen';
import Dashboard from './components/Dashboard';
import AIConsole from './components/AIConsole';
import { BackgroundParticles, GridFloor } from './components/Background';
import HologramAvatar from './avatar/HologramAvatar';
import { SoundManager } from './components/SoundManager';
import { VoiceEngine } from './components/VoiceEngine';

// Sections
import Landing from './sections/Landing';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Career from './sections/Career';
import Companies from './sections/Companies';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

export default function App() {
  const [bootComplete, setBootComplete] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('landing');
  
  // Voice engine & Lip Sync States
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speakingText, setSpeakingText] = useState<string>('');
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Command telemetry metric
  const [commandCount, setCommandCount] = useState<number>(0);
  const [showHelp, setShowHelp] = useState<boolean>(false);

  // Resume Modal Overlay
  const [showResume, setShowResume] = useState<boolean>(false);

  // Initialize speech callbacks
  useEffect(() => {
    VoiceEngine.init((speaking, text) => {
      setIsSpeaking(speaking);
      setSpeakingText(text);
    });
    return () => VoiceEngine.stop();
  }, []);

  // Speak section scripts on nav click
  const handleSectionChange = (section: string) => {
    if (section === activeSection) return;
    
    SoundManager.playClick();
    setActiveSection(section);
    
    // Narrate active section details
    if (section === 'landing') VoiceEngine.speakSection('intro');
    else if (section === 'about') VoiceEngine.speakSection('about');
    else if (section === 'skills') VoiceEngine.speakSection('skills');
    else if (section === 'projects') VoiceEngine.speakSection('projects');
    else if (section === 'goals') VoiceEngine.speakSection('goals');
    else if (section === 'targets') VoiceEngine.speakSection('contact'); // narrate targets/contact speech
    else if (section === 'achievements') VoiceEngine.speakSection('achievements');
    else if (section === 'contact') VoiceEngine.speakSection('contact');
  };

  const incrementCommand = () => {
    setCommandCount(prev => prev + 1);
  };

  if (!bootComplete) {
    return <BootScreen onBootComplete={() => setBootComplete(true)} />;
  }

  // Navigation Button definition
  const NAV_ITEMS = [
    { id: 'landing', label: 'CORE_MAIN', icon: <Compass className="h-4 w-4" /> },
    { id: 'about', label: 'DOSSIER_BIO', icon: <User className="h-4 w-4" /> },
    { id: 'skills', label: 'NEURAL_SKILLS', icon: <Layers className="h-4 w-4" /> },
    { id: 'projects', label: 'PROJ_MATRIX', icon: <Layers className="h-4 w-4" /> },
    { id: 'goals', label: 'ROADMAP_GOALS', icon: <Milestone className="h-4 w-4" /> },
    { id: 'targets', label: 'TARGET_CORPS', icon: <Building2 className="h-4 w-4" /> },
    { id: 'achievements', label: 'ACHIEVE_WALL', icon: <Award className="h-4 w-4" /> },
    { id: 'contact', label: 'TRANS_SIGNAL', icon: <Radio className="h-4 w-4" /> }
  ];

  return (
    <div className="relative w-screen h-screen bg-[#050811] text-slate-200 overflow-hidden font-sans dashboard-grid-pattern selection:bg-cyan-500/20">
      
      {/* ================= BACKGROUND 3D CANVAS STAGE ================= */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} eventSource={document.getElementById('root') || undefined}>
          <ambientLight intensity={0.8} />
          <BackgroundParticles />
          <GridFloor />
          
          {/* Avatar rendering centered inside the 3D grid environment */}
          {/* We smoothly adjust position of the avatar mesh slightly left/right based on active section */}
          <group 
            position={
              activeSection === 'landing' 
                ? [0, -0.4, 0.5] // Centered & closer on Landing
                : activeSection === 'skills' || activeSection === 'contact'
                  ? [-3.0, -0.2, 0] // Pushed far left on big multi-panels
                  : [-1.6, -0.2, 0.5] // Offset left on regular side pages
            }
            scale={
              activeSection === 'landing' ? 1.0 : 0.85
            }
          >
            <HologramAvatar isSpeaking={isSpeaking} />
          </group>
        </Canvas>
      </div>

      {/* ================= DASHBOARD HUD OVERLAYS ================= */}
      <Dashboard 
        isMuted={isMuted} 
        onMuteToggle={(muted) => setIsMuted(muted)}
        isSpeaking={isSpeaking}
        onOpenHelp={() => setShowHelp(true)}
        terminalCommandCount={commandCount}
      />

      {/* ================= MAIN INTERACTIVE CONTAINER ================= */}
      <main className="absolute inset-x-0 top-16 bottom-10 z-10 px-6 py-6 overflow-hidden flex flex-col md:grid md:grid-cols-12 gap-6 select-none">
        
        {/* ================= COLUMN 1: LEFT NAVIGATION & TELEMETRY CLI ================= */}
        <div className="col-span-3 flex flex-col gap-4 h-full">
          {/* Cyber navigation list */}
          <nav className="glass-panel p-3 rounded-lg border border-cyan-500/10 space-y-1">
            <span className="font-fira text-[8px] text-cyan-500/50 block px-2 mb-2 tracking-wider">NAV_CORE_LINK // PORTAL</span>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                onMouseEnter={() => SoundManager.playHover()}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded text-[10px] font-orbitron font-bold tracking-widest transition-all duration-200 border cursor-pointer ${
                  activeSection === item.id 
                    ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.15)]' 
                    : 'bg-transparent border-transparent text-slate-400 hover:border-cyan-500/20 hover:bg-cyan-500/5 hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* CLI Telemetry Console */}
          <div className="flex-1 overflow-hidden min-h-[140px] md:min-h-none">
            <AIConsole 
              activeSection={activeSection}
              setActiveSection={handleSectionChange}
              speakingText={speakingText}
              isSpeaking={isSpeaking}
              onIncrementCommand={incrementCommand}
              showHelp={showHelp}
              onCloseHelp={() => setShowHelp(false)}
            />
          </div>
        </div>

        {/* ================= COLUMN 2: CENTER/RIGHT DYNAMIC CONTENT VIEWPORTS ================= */}
        <div className="col-span-9 h-full flex items-center justify-end relative">
          
          {/* Framer motion section transitions */}
          <div className="w-full h-full flex items-center justify-end">
            <AnimatePresence mode="wait">
              
              {activeSection === 'landing' && (
                <motion.div 
                  key="landing"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Landing onNavigate={handleSectionChange} onOpenResume={() => setShowResume(true)} />
                </motion.div>
              )}

              {activeSection === 'about' && (
                <motion.div 
                  key="about"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <About />
                </motion.div>
              )}

              {activeSection === 'skills' && (
                <motion.div 
                  key="skills"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Skills />
                </motion.div>
              )}

              {activeSection === 'projects' && (
                <motion.div 
                  key="projects"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Projects />
                </motion.div>
              )}

              {activeSection === 'goals' && (
                <motion.div 
                  key="goals"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Career />
                </motion.div>
              )}

              {activeSection === 'targets' && (
                <motion.div 
                  key="targets"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Companies />
                </motion.div>
              )}

              {activeSection === 'achievements' && (
                <motion.div 
                  key="achievements"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Achievements />
                </motion.div>
              )}

              {activeSection === 'contact' && (
                <motion.div 
                  key="contact"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-end"
                >
                  <Contact />
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </main>

      {/* ================= RESUME DOSSIER OVERLAY MODAL ================= */}
      {showResume && (
        <div className="fixed inset-0 z-50 bg-[#050811]/95 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="w-full max-w-2xl glass-panel border-glow-cyan p-6 rounded-lg relative overflow-hidden flex flex-col max-h-[85vh] scanline">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/10 mb-4 flex-shrink-0">
              <div className="flex items-center gap-2 text-cyan-400 font-orbitron font-bold text-xs tracking-wider">
                <FileText className="h-4 w-4" />
                <span>SYSTEM_RESUME_READER: ANUJ_ARUN_KUMAR</span>
              </div>
              <button
                onClick={() => {
                  SoundManager.playClick();
                  setShowResume(false);
                }}
                className="p-1 border border-cyan-500/20 hover:border-red-500 rounded bg-cyan-950/10 text-slate-400 hover:text-red-400 transition-all duration-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Resume content mockup with active columns */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-6 font-sans text-xs text-slate-300 scrollbar p-2 select-none">
              
              {/* Header inside Dossier */}
              <div className="border-b border-slate-800 pb-4 text-center">
                <h2 className="font-orbitron font-black text-2xl text-cyan-400 uppercase tracking-widest leading-none">ANUJ ARUN KUMAR</h2>
                <p className="text-[10px] text-slate-500 font-fira tracking-tight mt-2">
                  B.TECH ARTIFICIAL INTELLIGENCE & DATA SCIENCE STUDENT
                </p>
                <p className="text-[9px] text-slate-500 font-fira tracking-tight mt-0.5">
                  arunanuj31@gmail.com // +91 7093224401 // VIGNAN ITS [GRAD: 2028]
                </p>
              </div>

              {/* Education dossier sector */}
              <div>
                <span className="font-fira text-[9px] text-cyan-500/70 tracking-widest font-bold block mb-2">01 // ACADEMIC_DOSSIER</span>
                <div className="p-3 bg-cyan-950/5 border border-cyan-500/10 rounded">
                  <div className="flex justify-between font-orbitron font-bold text-slate-200 text-[11px] mb-1">
                    <span>B.Tech in Artificial Intelligence & Data Science</span>
                    <span className="text-cyan-400">2024 - 2028</span>
                  </div>
                  <p className="font-sans font-light text-slate-400 text-[10px]">
                    Vignan Institute of Technology and Science. Focused on core machine learning, prompt templates, backend frameworks, data structures, and database telemetry systems.
                  </p>
                </div>
              </div>

              {/* Key Skills Dossier */}
              <div>
                <span className="font-fira text-[9px] text-cyan-500/70 tracking-widest font-bold block mb-2">02 // TECHNICAL_SKILLS_INDEX</span>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 bg-black/40 border border-slate-800 rounded">
                    <span className="text-[9px] font-fira text-cyan-400 block mb-1">DEVELOPMENT</span>
                    <p className="text-[10px] text-slate-400 font-light leading-relaxed">Python, Java, C, HTML, CSS, JavaScript, Firebase, Supabase, SQL, VS Code, Antigravity</p>
                  </div>
                  <div className="p-2.5 bg-black/40 border border-slate-800 rounded">
                    <span className="text-[9px] font-fira text-cyan-400 block mb-1">ARTIFICIAL INTELLIGENCE</span>
                    <p className="text-[10px] text-slate-400 font-light leading-relaxed">Prompt Engineering, Chatbot Design and Contexts, AI Fundamentals, Face Recognition</p>
                  </div>
                </div>
              </div>

              {/* Projects dossier sector */}
              <div>
                <span className="font-fira text-[9px] text-cyan-500/70 tracking-widest font-bold block mb-2">03 // ACTIVE_PROJECTS_SCHEMATICS</span>
                <div className="space-y-2">
                  <div className="p-3 bg-black/40 border border-slate-800 rounded">
                    <div className="flex justify-between font-orbitron font-bold text-slate-200 text-[11px] mb-1">
                      <span>Jarvis AI Assistant</span>
                      <span className="text-cyan-400">Speech & OpenAI</span>
                    </div>
                    <p className="font-sans font-light text-slate-400 text-[10px]">
                      Intelligent voice-activated agent capable of executing local OS workflows, orchestrating custom algorithms, and generating secure prompt computations.
                    </p>
                  </div>
                  <div className="p-3 bg-black/40 border border-slate-800 rounded">
                    <div className="flex justify-between font-orbitron font-bold text-slate-200 text-[11px] mb-1">
                      <span>Smart Attendance System</span>
                      <span className="text-cyan-400">OpenCV & Python</span>
                    </div>
                    <p className="font-sans font-light text-slate-400 text-[10px]">
                      Harnesses facial node recognition frameworks to establish rapid automated video checks for student attendance telemetry logs.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="flex justify-end pt-3 border-t border-cyan-500/10 mt-4 flex-shrink-0">
              <button
                onClick={() => {
                  SoundManager.playClick();
                  // Custom procedural mock download click
                  const link = document.createElement('a');
                  link.href = '#';
                  link.click();
                  alert('TRANSMITTING RESUME FILE TO LOCAL FILESYSTEM: ANUJ_CV.PDF');
                }}
                className="flex items-center gap-2 px-6 py-2 border border-cyan-400 text-cyan-400 rounded bg-cyan-950/15 hover:bg-cyan-500/25 font-orbitron font-bold text-xs tracking-widest cursor-pointer transition-all duration-200"
              >
                <FileText className="h-4 w-4" />
                DOWNLOAD PDF TELEMETRY
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
