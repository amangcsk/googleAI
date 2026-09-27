/**
 * Google AI Learning Hub - Audio & Ambient Sound Engine
 * Zero-dependency Web Audio API synthesizer for UI effects & focus ambient noise
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function(ns) {
  class SoundEngine {
    constructor() {
      this.audioCtx = null;
      this.isMuted = localStorage.getItem('googleai_sound_muted') === 'true';
      
      // Ambient generators state
      this.ambientNodes = {
        rain: null,
        synth: null,
        brown: null
      };
      this.isAmbientPlaying = false;
    }

    getAudioContext() {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      return this.audioCtx;
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      localStorage.setItem('googleai_sound_muted', this.isMuted);
      if (!this.isMuted) {
        this.pop();
      } else {
        this.stopAllAmbient();
      }
      return this.isMuted;
    }

    // 1. Pop / UI Click
    pop() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(1100, now + 0.06);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
      } catch (e) {}
    }

    // 2. Soft Beep
    softBeep() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } catch (e) {}
    }

    // 3. Quiz Success / Celebration Fanfare
    fanfare() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const startTime = now + (idx * 0.065);
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.18, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.38);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.38);
        });
      } catch (e) {}
    }

    // 4. Quest Completed Chime
    success() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const notes = [587.33, 739.99, 880.00, 1174.66];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const startTime = now + (idx * 0.08);
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.15, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.32);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.32);
        });
      } catch (e) {}
    }

    // 5. Wrong Answer Buzz
    buzz() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(130, now + 0.2);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } catch (e) {}
    }

    // 6. Game Collision / GameOver sound
    hit() {
      if (this.isMuted) return;
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.18);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } catch (e) {}
    }

    // 7. Ambient Rain Generator (Procedural White/Pink Noise with Filter)
    toggleRainAmbient(enable) {
      if (this.isMuted) return false;
      const ctx = this.getAudioContext();
      
      if (!enable) {
        if (this.ambientNodes.rain) {
          try {
            this.ambientNodes.rain.source.stop();
            this.ambientNodes.rain.gain.disconnect();
          } catch(e) {}
          this.ambientNodes.rain = null;
        }
        return false;
      }

      if (this.ambientNodes.rain) return true;

      try {
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + white * 0.05;
          b1 = 0.96 * b1 + white * 0.11;
          b2 = 0.86 * b2 + white * 0.25;
          output[i] = (b0 + b1 + b2) * 0.35;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.08, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        whiteNoise.start();
        this.ambientNodes.rain = { source: whiteNoise, gain, filter };
        return true;
      } catch (e) {
        return false;
      }
    }

    // 8. Zen Synth Chords (Peaceful Lo-Fi Ambient Pad)
    toggleSynthAmbient(enable) {
      if (this.isMuted) return false;
      const ctx = this.getAudioContext();

      if (!enable) {
        if (this.ambientNodes.synth) {
          this.ambientNodes.synth.oscs.forEach(o => {
            try { o.stop(); } catch(e){}
          });
          this.ambientNodes.synth.gain.disconnect();
          this.ambientNodes.synth = null;
        }
        return false;
      }

      if (this.ambientNodes.synth) return true;

      try {
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.connect(ctx.destination);

        const freqs = [220.00, 261.63, 329.63, 392.00]; // Am7 chord
        const oscs = freqs.map(freq => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          osc.connect(gain);
          osc.start();
          return osc;
        });

        this.ambientNodes.synth = { oscs, gain };
        return true;
      } catch (e) {
        return false;
      }
    }

    stopAllAmbient() {
      this.toggleRainAmbient(false);
      this.toggleSynthAmbient(false);
    }
  }

  ns.Sound = new SoundEngine();
})(window.GoogleAIHub);
