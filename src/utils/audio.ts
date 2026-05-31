// Sound synthesis utility for sci-fi HUD audio feedback using the Web Audio API.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    // Only initialize on first user interaction to satisfy browser security restrictions
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a classic sci-fi tactical cursor hover blip
export function playHoverBlip() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, ctx.currentTime); // Pitch A5
  osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.04); // Ramp up

  gain.gain.setValueAtTime(0.015, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

// Play a mechanical clicking/select sound
export function playSelectTick() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  const gain2 = ctx.createGain();

  osc1.type = 'square';
  osc1.frequency.setValueAtTime(1600, ctx.currentTime);
  osc1.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(1000, ctx.currentTime);
  osc2.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.12);

  gain1.gain.setValueAtTime(0.02, ctx.currentTime);
  gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

  gain2.gain.setValueAtTime(0.03, ctx.currentTime);
  gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

  osc1.connect(gain1);
  osc2.connect(gain2);

  gain1.connect(ctx.destination);
  gain2.connect(ctx.destination);

  osc1.start();
  osc2.start();

  osc1.stop(ctx.currentTime + 0.09);
  osc2.stop(ctx.currentTime + 0.13);
}

// Play a heavy neon charging swell when selecting Class or Play Game
export function playChargeSwell() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(80, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 0.4);

  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.2);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.4);
}

// Play a synthesized "Defeat or Danger Alarm" sound
export function playAlarm() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(440, now);
  osc.frequency.linearRampToValueAtTime(660, now + 0.15);
  osc.frequency.linearRampToValueAtTime(440, now + 0.3);

  gain.gain.setValueAtTime(0.015, now);
  gain.gain.linearRampToValueAtTime(0.015, now + 0.25);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(now + 0.3);
}
