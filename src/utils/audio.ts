class AudioManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    // Lazy-load audio state from localStorage if available
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('civic_hero_audio_muted');
      if (saved !== null) {
        this.isMuted = saved === 'true';
      }
    }
  }

  private initContext() {
    if (!this.ctx) {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('civic_hero_audio_muted', String(this.isMuted));
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playClick() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const now = this.ctx.currentTime;
      // Using 'triangle' wave for a softer, wood-block/bubble organic sound
      osc.type = 'triangle';
      
      // Extremely quick frequency sweep for an organic, pleasant "pop" or "bubble click"
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);

      // Increased gain for richer volume response (0.28 instead of 0.06)
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      console.warn('Audio playClick error:', e);
    }
  }

  public playSuccess() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      // Multi-tone layered chord chime (crystal bell style)
      const playNote = (freq: number, start: number, duration: number, volume: number) => {
        if (!this.ctx) return;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator(); // Octave harmonic to add sweetness
        const gain = this.ctx.createGain();

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);

        osc1.type = 'triangle'; // Warm fundamental
        osc1.frequency.setValueAtTime(freq, start);

        osc2.type = 'sine'; // Shimmering octave
        osc2.frequency.setValueAtTime(freq * 2, start);

        gain.gain.setValueAtTime(0.0, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

        osc1.start(start);
        osc2.start(start);
        osc1.stop(start + duration);
        osc2.stop(start + duration);
      };

      // Play major third/fifth sequence with beautiful bell tones at higher volume
      playNote(523.25, now, 0.45, 0.24);      // C5
      playNote(659.25, now + 0.06, 0.5, 0.24);  // E5
      playNote(784.00, now + 0.12, 0.55, 0.28); // G5
      playNote(1046.50, now + 0.18, 0.65, 0.20); // C6
    } catch (e) {
      console.warn('Audio playSuccess error:', e);
    }
  }

  public playWarning() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      // Clean high-to-low warnings
      const playNote = (freq: number, start: number, duration: number, volume: number) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

        osc.start(start);
        osc.stop(start + duration);
      };

      playNote(330, now, 0.25, 0.20);
      playNote(261.63, now + 0.12, 0.35, 0.20);
    } catch (e) {
      console.warn('Audio playWarning error:', e);
    }
  }

  public playToggle() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const now = this.ctx.currentTime;
      osc.type = 'triangle';
      
      // Delightful brief low-to-high chirp
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.08);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      console.warn('Audio playToggle error:', e);
    }
  }

  public playSlide() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const now = this.ctx.currentTime;
      osc.type = 'triangle';
      
      // Smooth downward drop
      osc.frequency.setValueAtTime(550, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.15);

      gain.gain.setValueAtTime(0.80, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {
      console.warn('Audio playSlide error:', e);
    }
  }

  public playLogout() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      const playNote = (freq: number, start: number, duration: number, volume: number) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine'; // Smooth sine wave
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

        osc.start(start);
        osc.stop(start + duration);
      };

      // Two-tone descending chime
      playNote(659.25, now, 0.2, 0.6); // E5
      playNote(440.00, now + 0.12, 0.4, 0.6); // A4
    } catch (e) {
      console.warn('Audio playLogout error:', e);
    }
  }
}

export const audio = new AudioManager();
