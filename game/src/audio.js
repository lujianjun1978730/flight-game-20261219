// Tiny WebAudio synth for LANTERN LINE: no assets, no network.
let audioCtx = null;
let muted = false;

function ensureContext() {
  if (!audioCtx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctor();
  }
  return audioCtx;
}

export function beep(freq = 660, dur = .12, type = 'sine', gain = .05) {
  if (muted) return;
  try {
    const ctx = ensureContext();
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    vol.gain.setValueAtTime(gain, ctx.currentTime);
    vol.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + dur);
    osc.connect(vol).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (err) { /* audio is decoration; never break the flight */ }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

const later = (fn, ms) => setTimeout(fn, ms);
export const sfx = {
  gate() { beep(880, .12); later(() => beep(1320, .15), 90); },
  miss() { beep(220, .2, 'triangle'); },
  drop() { beep(520, .25, 'sine', .07); },
  thunder() { beep(70, .5, 'sawtooth', .09); },
  win() { [523, 659, 784, 1046].forEach((f, i) => later(() => beep(f, .22), i * 130)); },
  lose() { [392, 330, 262].forEach((f, i) => later(() => beep(f, .3, 'triangle'), i * 180)); },
};
