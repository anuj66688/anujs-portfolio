// AIConsole.tsx - Interactive CLI Terminal & Speaking Subtitle console

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Send, HelpCircle, ChevronRight } from 'lucide-react';
import { SoundManager } from './SoundManager';
import { VoiceEngine } from './VoiceEngine';

interface LogLine {
  id: string;
  type: 'info' | 'success' | 'command' | 'ai' | 'error';
  text: string;
  timestamp: string;
}

interface AIConsoleProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  speakingText: string;
  isSpeaking: boolean;
  onIncrementCommand: () => void;
  showHelp: boolean;
  onCloseHelp: () => void;
}

export default function AIConsole({
  activeSection,
  setActiveSection,
  speakingText,
  isSpeaking,
  onIncrementCommand,
  showHelp,
  onCloseHelp
}: AIConsoleProps) {
  const [inputValue, setInputValue] = useState<string>('');
  const [terminalLogs, setTerminalLogs] = useState<LogLine[]>([]);
  const consoleBottomRef = useRef<HTMLDivElement>(null);

  // Initial console message sequence
  useEffect(() => {
    const initialMsgs: LogLine[] = [
      { id: '1', type: 'info', text: 'JARVIS SECURE INTERACTION LINK ESTABLISHED.', timestamp: getTimestamp() },
      { id: '2', type: 'success', text: 'NEURAL CONSCIOUSNESS: ONLINE.', timestamp: getTimestamp() },
      { id: '3', type: 'ai', text: 'Hello. I am Anuj Arun Kumar. Ready to navigate. Type /help to see CLI protocols.', timestamp: getTimestamp() }
    ];
    setTerminalLogs(initialMsgs);
  }, []);

  // Update logs when active section changes
  useEffect(() => {
    addLog('info', `UPLINK SECTOR RESOLVED: ${activeSection.toUpperCase()}`);
  }, [activeSection]);

  // Sync spoken subtitles in terminal
  useEffect(() => {
    if (isSpeaking && speakingText) {
      // Find or update the last speaking line to animate subtitles in real time
      setTerminalLogs(prev => {
        const last = prev[prev.length - 1];
        if (last && last.type === 'ai' && last.text.startsWith('ANUJ_AI:')) {
          return [...prev.slice(0, -1), { ...last, text: `ANUJ_AI: "${speakingText}"` }];
        } else {
          return [...prev, {
            id: Math.random().toString(),
            type: 'ai',
            text: `ANUJ_AI: "${speakingText}"`,
            timestamp: getTimestamp()
          }];
        }
      });
    }
  }, [speakingText, isSpeaking]);

  // Auto scroll logs
  useEffect(() => {
    consoleBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  // Handle global Help manual display
  useEffect(() => {
    if (showHelp) {
      addLog('info', '--- JARVIS PROTOCOL DIRECTORY ---');
      addLog('info', '/landing      - Navigate to Central Core');
      addLog('info', '/about        - Retrieve digital background bio');
      addLog('info', '/skills       - Visualize 3D Skill Galaxy');
      addLog('info', '/projects     - Display floating project matrix');
      addLog('info', '/goals        - Retrieve software roadmap stages');
      addLog('info', '/targets      - View floating target companies');
      addLog('info', '/achievements - Display holographic achievements wall');
      addLog('info', '/contact      - Establish message beam terminal');
      addLog('info', '/voice on/off - Toggle Speech Synthesizer');
      addLog('info', '/clear        - Wipe terminal telemetry logs');
      addLog('info', '----------------------------------');
      onCloseHelp();
    }
  }, [showHelp]);

  const getTimestamp = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  };

  const addLog = (type: LogLine['type'], text: string) => {
    setTerminalLogs(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        type,
        text,
        timestamp: getTimestamp()
      }
    ]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    SoundManager.playClick();
    const cmd = inputValue.trim().toLowerCase();
    addLog('command', `guest@jarvis:~$ ${inputValue}`);
    setInputValue('');
    onIncrementCommand();

    // Command Parser
    if (cmd === '/help') {
      addLog('info', '=== AVAILABLE COMMUNICATIONS PROTOCOLS ===');
      addLog('info', '/landing      - Display Landing core details');
      addLog('info', '/about        - Retrieve bio data files');
      addLog('info', '/skills       - Access 3D skill orbit matrix');
      addLog('info', '/projects     - Load futuristic floating projects cards');
      addLog('info', '/goals        - Show digital career roadmap blueprints');
      addLog('info', '/targets      - Render target company orbital clouds');
      addLog('info', '/achievements - Reveal achievements terminal wall');
      addLog('info', '/contact      - Boot communication relay form');
      addLog('info', '/voice on     - Activate speech synthesis vocals');
      addLog('info', '/voice off    - Deactivate speech synthesis vocals');
      addLog('info', '/clear        - Flush all telemetry logs');
      addLog('info', '==========================================');
    } else if (cmd === '/clear') {
      setTerminalLogs([{ id: 'clear-reset', type: 'info', text: 'Telemetry logs flushed. Secure CLI link active.', timestamp: getTimestamp() }]);
    } else if (cmd === '/landing') {
      setActiveSection('landing');
    } else if (cmd === '/about') {
      setActiveSection('about');
    } else if (cmd === '/skills') {
      setActiveSection('skills');
    } else if (cmd === '/projects') {
      setActiveSection('projects');
    } else if (cmd === '/goals') {
      setActiveSection('goals');
    } else if (cmd === '/targets') {
      setActiveSection('targets');
    } else if (cmd === '/achievements') {
      setActiveSection('achievements');
    } else if (cmd === '/contact') {
      setActiveSection('contact');
    } else if (cmd === '/voice on') {
      VoiceEngine.setMute(false);
      SoundManager.setMute(false);
      addLog('success', 'SPEECH VOCAL SYSTEM ONLINE. JARVIS AUTOPILOT ENABLED.');
      VoiceEngine.speak("Voice vocal system initialized. I will assist you with navigation.");
    } else if (cmd === '/voice off') {
      VoiceEngine.setMute(true);
      addLog('success', 'SPEECH VOCAL SYSTEM MUTED. RADAR SILENCE ENABLED.');
    } else {
      // Procedural fallback response
      addLog('ai', 'ANUJ_AI: "Input parsed. Synthesizing responsive telemetry."');
      VoiceEngine.speak(`Affirmative command received. Custom prompt parsed. Transmitting signals.`);
    }
  };

  return (
    <div className="flex flex-col h-full glass-panel rounded-lg overflow-hidden border border-cyan-500/20 scanline select-none">
      
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-cyan-950/20 border-b border-cyan-500/10 text-xs">
        <div className="flex items-center gap-2 text-cyan-400 font-orbitron font-semibold">
          <Terminal className="h-3.5 w-3.5" />
          <span>AI_ASSISTANT_TERMINAL</span>
        </div>
        <div className="flex items-center gap-1.5 font-fira text-[9px] text-cyan-500/50">
          <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
          SECURE_UPLINK
        </div>
      </div>

      {/* Terminal Log Output */}
      <div className="flex-1 p-3 overflow-y-auto font-fira text-[11px] space-y-2 max-h-[350px] md:max-h-none scrollbar">
        {terminalLogs.map(log => (
          <div key={log.id} className="flex gap-2">
            <span className="text-slate-600 font-light">[{log.timestamp}]</span>
            <div className={`flex-1 break-all ${
              log.type === 'success' ? 'text-emerald-400 font-semibold' :
              log.type === 'error' ? 'text-red-400' :
              log.type === 'command' ? 'text-amber-300 font-medium' :
              log.type === 'ai' ? 'text-cyan-400' : 'text-slate-400'
            }`}>
              {log.text}
            </div>
          </div>
        ))}
        <div ref={consoleBottomRef} />
      </div>

      {/* Real-time Subtitle indicator (Only visible on speech events and floating layout) */}
      {isSpeaking && (
        <div className="mx-3 my-1.5 p-2 bg-cyan-500/5 border border-cyan-500/20 rounded font-fira text-[10px] text-cyan-400 animate-pulse">
          <span className="font-bold font-orbitron mr-1 text-[9px] text-cyan-500/60 uppercase">VOICE TRANSMITTING:</span>
          {speakingText}
        </div>
      )}

      {/* Command prompt CLI input */}
      <form onSubmit={handleCommandSubmit} className="flex items-center border-t border-cyan-500/10 bg-black/40 px-3 py-2">
        <ChevronRight className="h-4 w-4 text-cyan-400 mr-1 flex-shrink-0 animate-pulse" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="ENTER CLI CODE PROTOCOL (e.g. /skills, /help)..."
          className="flex-1 bg-transparent text-cyan-300 font-fira text-[11px] focus:outline-none border-none placeholder-cyan-500/30 selection:bg-cyan-500/30"
        />
        <button
          type="submit"
          className="p-1 border border-cyan-500/30 hover:border-cyan-400 rounded bg-cyan-950/10 hover:bg-cyan-500/10 text-cyan-400 transition-all duration-200"
        >
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}
