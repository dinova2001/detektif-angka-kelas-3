// Lightweight offline-safe Web Audio API synthesizer + Web Speech API (TTS Bahasa Indonesia)

class SoundManager {
  private ctx: AudioContext | null = null;
  private muted = false;
  private musicTimer: number | null = null;
  private isMusicPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopIntroMusic();
      this.stopSpeech();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, volume = 0.08) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(540, 0.07, 'triangle', 0, 0.05);
  }

  public playCorrect() {
    this.playTone(523.25, 0.14, 'triangle', 0, 0.08);
    this.playTone(659.25, 0.14, 'triangle', 0.1, 0.08);
    this.playTone(783.99, 0.25, 'triangle', 0.2, 0.09);
  }

  public playWrong() {
    this.playTone(320, 0.16, 'sine', 0, 0.06);
    this.playTone(260, 0.22, 'sine', 0.14, 0.06);
  }

  public playComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'triangle', idx * 0.11, 0.09);
    });
  }

  public startIntroMusic(onStop?: () => void) {
    if (this.muted || this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    const melody = [392, 440, 493.88, 523.25, 493.88, 440, 392, 329.63, 392, 523.25, 659.25, 587.33];
    let step = 0;

    const playStep = () => {
      if (!this.isMusicPlaying || this.muted) {
        this.stopIntroMusic();
        onStop?.();
        return;
      }
      this.playTone(melody[step % melody.length], 0.24, 'triangle', 0, 0.05);
      step += 1;
    };

    playStep();
    this.musicTimer = window.setInterval(playStep, 320);
  }

  public stopIntroMusic() {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public speak(text: string, onEnd?: () => void) {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) {
        utterance.voice = idVoice;
      }
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();
      window.speechSynthesis.speak(utterance);
    } catch {
      onEnd?.();
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }
}

export const soundManager = new SoundManager();
