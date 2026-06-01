// SoundManager.ts - Procedural Web Audio API sound generator for JARVIS UI

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    // AudioContext will be initialized on first user interaction to comply with browser autoplay policies
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (!mute) {
      this.initContext();
    }
  }

  public getMute(): boolean {
    return this.isMuted;
  }

  // Brief futuristic hover bip
  public playHover() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    // Cyan metallic hover sound
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2400, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  // Cybernetic chirp click
  public playClick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  // JARVIS OS Boot sweep - A grand synthetic ascending sound with frequency modulation
  public playBoot() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    
    // Core ascending sweep
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(100, t);
    osc1.frequency.exponentialRampToValueAtTime(1200, t + 1.2);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(50, t);
    osc2.frequency.exponentialRampToValueAtTime(600, t + 1.2);

    filter.type = 'bandpass';
    filter.Q.setValueAtTime(8, t);
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(2000, t + 1.2);

    gainNode.gain.setValueAtTime(0.0001, t);
    gainNode.gain.linearRampToValueAtTime(0.04, t + 0.2);
    gainNode.gain.linearRampToValueAtTime(0.02, t + 0.8);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 1.2);
    osc2.stop(t + 1.2);

    // Add a trailing high-pitched notification chirp
    setTimeout(() => {
      if (this.isMuted) return;
      this.playClick();
    }, 1200);
  }

  // Futuristic glitching transmission beam
  public playTransmit() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const duration = 0.4;
    
    // Create random digital noise bursts
    for (let i = 0; i < 5; i++) {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.type = i % 2 === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(300 + Math.random() * 2000, t + i * 0.07);
      
      gainNode.gain.setValueAtTime(0.02, t + i * 0.07);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.07 + 0.06);

      osc.start(t + i * 0.07);
      osc.stop(t + i * 0.07 + 0.06);
    }
  }
}

export const SoundManager = new SoundEngine();
