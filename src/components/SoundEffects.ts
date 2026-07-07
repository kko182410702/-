/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let isMutedState = false;

export const setMuted = (muted: boolean) => {
  isMutedState = muted;
};

export const getMuted = () => {
  return isMutedState;
};

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (isMutedState) return null;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch (e) {
    console.warn("Web Audio API is not supported or was blocked:", e);
    return null;
  }
}

export const sound = {
  playClick: () => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // Ignore audio failure
    }
  },

  playMeow: () => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      // Synthesize a cute "Meow" sound!
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Cat meow frequency modulation
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(450, now);
      osc1.frequency.linearRampToValueAtTime(950, now + 0.15);
      osc1.frequency.linearRampToValueAtTime(650, now + 0.4);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(900, now);
      osc2.frequency.linearRampToValueAtTime(1900, now + 0.15);
      osc2.frequency.linearRampToValueAtTime(1300, now + 0.4);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.2);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.4);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      
      osc1.start();
      osc2.start();
      osc1.stop(now + 0.4);
      osc2.stop(now + 0.4);
    } catch (e) {
      // Ignore audio failure
    }
  },

  playCorrect: () => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const playTone = (freq: number, startTime: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };
      
      // Happy Arpeggio (C5 - E5 - G5 - C6)
      playTone(523.25, now, 0.25);       // C5
      playTone(659.25, now + 0.08, 0.25); // E5
      playTone(783.99, now + 0.16, 0.25); // G5
      playTone(1046.50, now + 0.24, 0.35); // C6
    } catch (e) {
      // Ignore audio failure
    }
  },

  playWrong: () => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(70, now + 0.35);
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(now + 0.35);
    } catch (e) {
      // Ignore audio failure
    }
  },

  playVictory: () => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      
      // Cheerful retro fanfare
      const playTone = (freq: number, startTime: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.12, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const melody = [
        { freq: 523.25, time: 0 },    // C5
        { freq: 523.25, time: 0.12 }, // C5
        { freq: 523.25, time: 0.24 }, // C5
        { freq: 523.25, time: 0.36 }, // C5
        { freq: 659.25, time: 0.48 }, // E5
        { freq: 587.33, time: 0.60 }, // D5
        { freq: 659.25, time: 0.72 }, // E5
        { freq: 783.99, time: 0.84 }, // G5
        { freq: 1046.50, time: 1.04 } // C6 (long)
      ];

      melody.forEach(note => {
        playTone(note.freq, now + note.time, note.time === 1.04 ? 0.8 : 0.2);
      });
    } catch (e) {
      // Ignore audio failure
    }
  }
};
