// VoiceEngine.ts - Speech synthesis wrapper with lip-sync hooks for JARVIS AI Portfolio

export interface VoiceScripts {
  intro: string;
  about: string;
  skills: string;
  projects: string;
  goals: string;
  achievements: string;
  contact: string;
}

export const VOICE_SCRIPTS: VoiceScripts = {
  intro: "Hello. I am Anuj Arun Kumar, a B.Tech Artificial Intelligence and Data Science student from Vignan Institute of Technology and Science. I am passionate about Full Stack Development, Artificial Intelligence, and building innovative software solutions. Welcome to my interactive portfolio.",
  about: "I am a passionate Artificial Intelligence and Data Science student focused on developing intelligent applications, full-stack systems, and AI-powered solutions. I enjoy solving real-world problems using technology.",
  skills: "These are the technologies I use to build modern software solutions.",
  projects: "Here are some of the projects I have developed to strengthen my practical software engineering skills.",
  goals: "This is my career growth blueprint, outlining my path from an AI student to an AI Software Engineer.",
  achievements: "These are my milestones in project building, full stack development, and AI exploration.",
  contact: "I am always open to internships, collaborations, and new opportunities. Please transmit your message using the secure link below.",
};

class VoiceEngineClass {
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private onSpeakStateChange: ((speaking: boolean, text: string) => void) | null = null;
  private isMuted: boolean = false;
  private speechRate: number = 1.05; // Slightly fast for cyber-feel
  private speechPitch: number = 0.9;  // Slightly low/resonant tech voice

  public init(callback: (speaking: boolean, text: string) => void) {
    this.onSpeakStateChange = callback;
    // Bind to cancel any running speech on window unload
    window.addEventListener('beforeunload', () => this.stop());
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (mute) {
      this.stop();
    }
  }

  public getMute(): boolean {
    return this.isMuted;
  }

  public speak(text: string) {
    if (this.isMuted) return;

    // Stop current speech
    this.stop();

    if (!window.speechSynthesis) {
      console.warn("Speech synthesis not supported in this browser");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose premium/futuristic voices if available
    const voices = window.speechSynthesis.getVoices();
    // Prefer English voices that sound professional
    const preferredVoice = voices.find(v => 
      v.lang.startsWith('en') && 
      (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Zira') || v.name.includes('David') || v.name.includes('Hazel'))
    ) || voices.find(v => v.lang.startsWith('en')) || voices[0];

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.rate = this.speechRate;
    utterance.pitch = this.speechPitch;

    utterance.onstart = () => {
      if (this.onSpeakStateChange) {
        this.onSpeakStateChange(true, text);
      }
    };

    utterance.onend = () => {
      if (this.onSpeakStateChange) {
        this.onSpeakStateChange(false, '');
      }
      this.currentUtterance = null;
    };

    utterance.onerror = (e) => {
      console.error("Speech synthesis error", e);
      if (this.onSpeakStateChange) {
        this.onSpeakStateChange(false, '');
      }
      this.currentUtterance = null;
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  public speakSection(section: keyof VoiceScripts) {
    this.speak(VOICE_SCRIPTS[section]);
  }

  public stop() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (this.onSpeakStateChange) {
      this.onSpeakStateChange(false, '');
    }
    this.currentUtterance = null;
  }
}

export const VoiceEngine = new VoiceEngineClass();
