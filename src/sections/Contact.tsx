// Contact.tsx - Interactive Contact Signal Beam Terminal

import React, { useState } from 'react';
import { Mail, Phone, Terminal, User, Send, Radio, Loader } from 'lucide-react';
import { SoundManager } from '../components/SoundManager';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [transmissionStatus, setTransmissionStatus] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleHover = () => {
    SoundManager.playHover();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    SoundManager.playClick();
    setIsTransmitting(true);
    setTransmissionStatus('ESTABLISHING ENCRYPTED SIGNAL UPLINK...');

    // Simulate futuristic transmission beam steps
    const steps = [
      'TUNING SIGNAL FREQUENCIES...',
      'ENCRYPTING DATA FIELDS [AES_256]...',
      'TRANSMITTING SIGNAL BEAM...',
      'SIGNAL TRANSMITTED SUCCESSFULLY // ANUJ RETRIEVING DATA.'
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < steps.length) {
        setTransmissionStatus(steps[index]);
        if (steps[index].includes('TRANSMITTING')) {
          // Play data transfer digital sweeps
          SoundManager.playTransmit();
        }
        index++;
      } else {
        clearInterval(interval);
        setIsTransmitting(false);
        setFormData({ name: '', email: '', message: '' });
        // Clear message after showing success
        setTimeout(() => {
          setTransmissionStatus('');
        }, 5000);
      }
    }, 1200);
  };

  return (
    <div className="flex flex-col md:flex-row h-full max-w-4xl select-none px-4 items-center justify-center gap-6">
      
      {/* Left side panel: Contact Information dossier */}
      <div className="w-full md:w-2/5 glass-panel rounded-lg p-5 border border-cyan-500/20 text-left flex flex-col justify-between self-stretch">
        
        <div>
          <div className="flex items-center gap-2 font-fira text-[10px] text-cyan-500/50 mb-4 border-b border-cyan-500/10 pb-2">
            <Radio className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            <span>TRANSMITTER_DIRECTORY // UPLINK</span>
          </div>

          <h3 className="font-orbitron font-black text-xl tracking-wider text-slate-100 mb-2 leading-none uppercase">
            DIRECT BEAM
          </h3>
          <p className="text-slate-400 font-light text-[11px] leading-relaxed mb-6">
            Establish connection directly using traditional lines or professional holographic coordinate handles.
          </p>

          {/* Details list */}
          <div className="space-y-4 text-xs font-sans text-slate-300">
            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="p-2 border border-cyan-500/20 rounded bg-cyan-950/10 text-cyan-400">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] font-fira text-slate-500 block">ENCRYPTED_EMAIL</span>
                <a 
                  href="mailto:arunanuj31@gmail.com" 
                  className="font-orbitron font-bold text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  arunanuj31@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="p-2 border border-blue-500/20 rounded bg-blue-950/10 text-blue-400">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] font-fira text-slate-500 block">SECURE_VOICE_LINE</span>
                <a 
                  href="tel:7093224401" 
                  className="font-orbitron font-bold text-[11px] text-blue-400 hover:text-blue-300 transition-colors"
                >
                  +91 7093224401
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons placeholders */}
        <div className="mt-8 pt-4 border-t border-cyan-500/10 flex items-center justify-between">
          <span className="text-[9px] font-fira text-slate-500 uppercase">COORDINATE_HANDLES:</span>
          <div className="flex gap-3">
            <a 
              href="https://linkedin.com" // LinkedIn placeholder
              target="_blank"
              rel="noreferrer"
              onMouseEnter={handleHover}
              className="p-1.5 border border-cyan-500/30 rounded bg-cyan-950/10 hover:border-cyan-400 text-cyan-400 transition-all duration-200"
              title="LinkedIn Dossier"
            >
              <User className="h-4 w-4" />
            </a>
            <a 
              href="https://github.com" // GitHub placeholder
              target="_blank"
              rel="noreferrer"
              onMouseEnter={handleHover}
              className="p-1.5 border border-blue-500/30 rounded bg-blue-950/10 hover:border-blue-400 text-blue-400 transition-all duration-200"
              title="GitHub Telemetry"
            >
              <Terminal className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Right side panel: Secure signal transmitter form */}
      <div className="w-full md:w-3/5 glass-panel rounded-lg p-5 border border-cyan-500/20 text-left flex flex-col self-stretch justify-between relative overflow-hidden scanline">
        
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="flex gap-4">
            {/* Name */}
            <div className="flex-1">
              <label className="font-fira text-[9px] text-cyan-500/60 block mb-1">TRANSMITTER_NAME</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                onMouseEnter={handleHover}
                disabled={isTransmitting}
                placeholder="IDENTIFY SENDER..."
                className="w-full bg-black/40 border border-cyan-500/20 focus:border-cyan-400 focus:outline-none rounded px-3 py-2 text-xs font-fira text-cyan-300 placeholder-cyan-500/20"
              />
            </div>
            {/* Email */}
            <div className="flex-1">
              <label className="font-fira text-[9px] text-cyan-500/60 block mb-1">TRANSMITTER_EMAIL</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                onMouseEnter={handleHover}
                disabled={isTransmitting}
                placeholder="CONTACT_BEAM..."
                className="w-full bg-black/40 border border-cyan-500/20 focus:border-cyan-400 focus:outline-none rounded px-3 py-2 text-xs font-fira text-cyan-300 placeholder-cyan-500/20"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="font-fira text-[9px] text-cyan-500/60 block mb-1">ENCRYPTED_MESSAGE_BODY</label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              onMouseEnter={handleHover}
              disabled={isTransmitting}
              placeholder="WRITE SIGNALS TO TRANSMIT..."
              className="w-full bg-black/40 border border-cyan-500/20 focus:border-cyan-400 focus:outline-none rounded px-3 py-2 text-xs font-fira text-cyan-300 placeholder-cyan-500/20 resize-none"
            ></textarea>
          </div>

          {/* Transmitter Status display */}
          {transmissionStatus && (
            <div className={`p-2.5 rounded border font-fira text-[9px] leading-relaxed transition-all duration-200 ${
              transmissionStatus.includes('SUCCESSFULLY')
                ? 'border-emerald-500/30 bg-emerald-950/10 text-emerald-400'
                : 'border-cyan-500/30 bg-cyan-950/10 text-cyan-400 animate-pulse'
            }`}>
              <span className="font-bold mr-1 uppercase">BEAM_STATUS:</span>
              {transmissionStatus}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isTransmitting || !formData.name || !formData.email || !formData.message}
            className="w-full flex items-center justify-center gap-2 px-6 py-2.5 border border-cyan-400 hover:border-cyan-300 rounded bg-cyan-950/15 hover:bg-cyan-500/25 text-cyan-400 hover:shadow-[0_0_12px_rgba(0,240,255,0.2)] disabled:border-slate-800 disabled:bg-transparent disabled:text-slate-600 disabled:shadow-none font-orbitron font-bold text-xs tracking-widest cursor-pointer transition-all duration-200"
          >
            {isTransmitting ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                TRANSMITTING BEAM DATA...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                BEAM DATA TO ANUJ
              </>
            )}
          </button>
        </form>

      </div>

    </div>
  );
}
