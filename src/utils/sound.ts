// Web Audio API synthesizer for immediate, friendly educational game sound notifications.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.14
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /** Soft tap when clicking buttons or selecting choices */
  public playClick() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(540, now, 0.055, 'triangle', 0.07);
  }

  /** Cheerful ascending major chime when answering correctly (+10 points) */
  public playCorrect() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // C5 - E5 - G5 - C6
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, now + idx * 0.075, 0.22, 'triangle', 0.14);
    });
  }

  /** Gentle, encouraging two-note tone when answering incorrectly */
  public playIncorrect() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Gentle descending soft sine tones (E4 -> C4)
    this.playTone(329.63, now, 0.16, 'sine', 0.12);
    this.playTone(261.63, now + 0.14, 0.28, 'sine', 0.12);
  }

  /** Celebratory fanfare upon completing the final question */
  public playComplete(highScore: boolean) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = highScore
      ? [
          { f: 523.25, t: 0, d: 0.14 },
          { f: 659.25, t: 0.12, d: 0.14 },
          { f: 783.99, t: 0.24, d: 0.14 },
          { f: 1046.5, t: 0.38, d: 0.42 },
        ]
      : [
          { f: 440, t: 0, d: 0.15 },
          { f: 554.37, t: 0.14, d: 0.15 },
          { f: 659.25, t: 0.28, d: 0.35 },
        ];

    melody.forEach((n) => {
      this.playTone(n.f, now + n.t, n.d, 'triangle', 0.15);
    });
  }
}

export const soundEngine = new SoundEngine();
