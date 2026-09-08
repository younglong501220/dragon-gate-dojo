/**
 * Web Audio API based 8-bit synthesizer for authentic Yie Ar Kung-Fu retro soundscape.
 */

class RetroAudioSystem {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  public isBgmEnabled: boolean = true;
  private bgmInterval: number | null = null;
  private bgmStep: number = 0;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public activate() {
    this.initCtx();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.bgmInterval) {
      this.stopBgm();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public toggleBgm(): boolean {
    this.isBgmEnabled = !this.isBgmEnabled;
    if (!this.isBgmEnabled) {
      this.stopBgm();
    }
    return this.isBgmEnabled;
  }

  public play(type: 'punch' | 'kick' | 'hit' | 'fire' | 'jump' | 'deflect' | 'win' | 'gameover' | 'gong') {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    try {
      if (type === 'hit') {
        // Heavy impact crunch
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.14);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.14);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (type === 'punch') {
        // Fast whoosh
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.08);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'kick') {
        // Snappy kick whoosh
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.09);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.09);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'fire') {
        // Classic projectile fireball whistle
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(640, now + 0.18);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'jump') {
        // Quick 8-bit upward chirp
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.1);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'deflect') {
        // Metallic clash / deflection
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc1.type = 'square';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(880, now);
        osc2.frequency.setValueAtTime(1320, now);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22);
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.22);
        osc2.stop(now + 0.22);
      } else if (type === 'gong') {
        // Stage intro gong
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.6);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
      } else if (type === 'win') {
        // Stage clear triumphant fanfare
        const notes = [261.6, 329.6, 392.0, 523.3, 659.3, 784.0];
        notes.forEach((f, idx) => {
          if (!this.ctx) return;
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'square';
          o.frequency.value = f;
          g.gain.setValueAtTime(0.16, now + idx * 0.08);
          g.gain.linearRampToValueAtTime(0.01, now + (idx + 1) * 0.08);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + idx * 0.08);
          o.stop(now + (idx + 1) * 0.08);
        });
      } else if (type === 'gameover') {
        // Descending defeat notes
        const notes = [392, 349, 311, 261, 233, 196];
        notes.forEach((f, idx) => {
          if (!this.ctx) return;
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'triangle';
          o.frequency.value = f;
          g.gain.setValueAtTime(0.18, now + idx * 0.16);
          g.gain.linearRampToValueAtTime(0.01, now + (idx + 1) * 0.16);
          o.connect(g);
          g.connect(this.ctx.destination);
          o.start(now + idx * 0.16);
          o.stop(now + (idx + 1) * 0.16);
        });
      }
    } catch {
      // Ignore audio synthesis errors
    }
  }

  /**
   * Authentic Yie Ar Kung-Fu inspired 8-bit chiptune loop
   */
  public startBgm() {
    if (this.bgmInterval || !this.isBgmEnabled || this.isMuted) return;
    this.initCtx();
    this.bgmStep = 0;

    // Classic 1985 Konami martial arts motif: D - F - G - A - C - D pentatonic
    const melody = [
      293.66, 0, 349.23, 392.00, 440.00, 392.00, 349.23, 293.66,
      392.00, 440.00, 523.25, 440.00, 392.00, 349.23, 293.66, 0,
      349.23, 392.00, 440.00, 523.25, 587.33, 523.25, 440.00, 392.00,
      440.00, 392.00, 349.23, 293.66, 261.63, 293.66, 0, 0
    ];

    const bass = [
      146.83, 146.83, 146.83, 146.83, 130.81, 130.81, 130.81, 130.81,
      174.61, 174.61, 174.61, 174.61, 146.83, 146.83, 146.83, 146.83,
      130.81, 130.81, 130.81, 130.81, 174.61, 174.61, 174.61, 174.61,
      146.83, 146.83, 130.81, 130.81, 116.54, 146.83, 146.83, 146.83
    ];

    this.bgmInterval = window.setInterval(() => {
      if (this.isMuted || !this.isBgmEnabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const mNote = melody[this.bgmStep % melody.length];
      const bNote = bass[this.bgmStep % bass.length];

      // Lead Melody (Pulse / Square)
      if (mNote > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(mNote, now);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }

      // Bass Rhythm (Triangle)
      if (bNote > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.setValueAtTime(bNote, now);
        bGain.gain.setValueAtTime(0.065, now);
        bGain.gain.exponentialRampToValueAtTime(0.005, now + 0.11);
        bOsc.connect(bGain);
        bGain.connect(this.ctx.destination);
        bOsc.start(now);
        bOsc.stop(now + 0.12);
      }

      this.bgmStep++;
    }, 140);
  }

  public stopBgm() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

export const retroAudio = new RetroAudioSystem();
