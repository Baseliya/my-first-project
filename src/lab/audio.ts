// Синтез звуку в браузері (без аудіофайлів). Викликати лише після дії користувача.
let ctx: AudioContext | null = null;
function ac(): AudioContext | null {
  try {
    const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!A) return null;
    ctx = ctx ?? new A();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch { return null; }
}
export function playTone(hz: number, dur = 0.7, when = 0, vol = 0.25) {
  const c = ac(); if (!c) return false;
  const t = c.currentTime + when; const o = c.createOscillator(); const g = c.createGain();
  o.type = 'triangle'; o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05); return true;
}
export const playClick = (when = 0) => playTone(880, 0.12, when, 0.3);
