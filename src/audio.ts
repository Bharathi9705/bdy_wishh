// Original synthesized music and effects; optional MP3s in /public/audio override each mood.
export type Mood = 'night' | 'celebrate' | 'letter' | 'finale';
const SONGS: Record<Mood, { step: number; chords: number[][] }> = {
  night: { step: .55, chords: [[57,64,69,72],[53,60,65,69],[48,55,64,67],[55,62,67,71]] },
  celebrate: { step: .24, chords: [[60,67,72,76],[55,71,74,79],[57,69,72,76],[53,69,72,77]] },
  letter: { step: .65, chords: [[53,57,64,69],[52,55,62,67],[50,57,60,65],[48,55,60,64]] },
  finale: { step: .32, chords: [[60,64,67,76],[55,62,71,79],[57,64,72,81],[53,65,72,77]] },
};
let ctx: AudioContext | null = null, bus: GainNode, mood: Mood = 'night', timer = 0, n = 0;
let on = true, paused = false;
const player = new Audio(); player.loop = true; player.volume = .6;
const files: Partial<Record<Mood, string>> = {};
(Object.keys(SONGS) as Mood[]).forEach(async m => {
  const url = `/audio/${m}.mp3`;
  try {
    const r = await fetch(url, { method: 'HEAD' });
    if (r.ok && r.headers.get('content-type')?.startsWith('audio')) { files[m] = url; if (m === mood && ctx) start(); }
  } catch { /* offline: keep synth */ }
});

function tone(freq: number, at: number, len: number, vol: number, out: AudioNode, type: OscillatorType = 'triangle') {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + .02);
  g.gain.exponentialRampToValueAtTime(.0001, at + len);
  o.connect(g).connect(out); o.start(at); o.stop(at + len);
}
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

function start() {
  if (!ctx) return;
  window.clearInterval(timer); player.pause();
  const t = ctx.currentTime;
  if (bus) { const old = bus; old.gain.setTargetAtTime(0, t, .4); setTimeout(() => old.disconnect(), 2500); }
  bus = ctx.createGain(); bus.gain.setValueAtTime(.0001, t); bus.gain.linearRampToValueAtTime(1, t + 1.2); bus.connect(ctx.destination);
  if (!on || paused) return;
  const file = files[mood];
  if (file) { if (!player.src.endsWith(file)) player.src = file; player.play().catch(() => {}); return; }
  n = 0;
  const { step, chords } = SONGS[mood];
  timer = window.setInterval(() => {
    const c = chords[Math.floor(n / 8) % chords.length], i = [0,1,2,3,2,1,2,3][n % 8], at = ctx!.currentTime + .05;
    tone(hz(c[i]), at, step * 3.5, .09, bus);
    if (n % 8 === 0) tone(hz(c[0] - 12), at, step * 8, .08, bus, 'sine');
    if (n % 4 === 2) tone(hz(c[(n % 3) + 1] + 12), at, step * 4, .04, bus, 'sine');
    n++;
  }, step * 1000);
}
export function unlock() { // call from a user gesture
  if (!ctx) { ctx = new AudioContext(); start(); }
  if (ctx.state === 'suspended') ctx.resume();
}
export function setMood(m: Mood) { if (m !== mood) { mood = m; start(); } }
export function setSound(enabled: boolean, pause: boolean) { if (enabled !== on || pause !== paused) { on = enabled; paused = pause; start(); } }
export function chime() { if (ctx && on) [84,88,91,96].forEach((m, i) => tone(hz(m), ctx!.currentTime + i * .08, .9, .05, ctx!.destination, 'sine')); }
export function boom() {
  if (!ctx || !on) return;
  const t = ctx.currentTime;
  tone(90, t, .6, .15, ctx.destination, 'sine');
  for (let i = 0; i < 12; i++) tone(1500 + Math.random() * 3000, t + .1 + Math.random() * .6, .12, .02, ctx.destination);
}
