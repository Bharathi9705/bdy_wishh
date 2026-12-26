export type Mood = 'night' | 'celebrate' | 'letter' | 'finale';

const player = new Audio('/audio/bgm.mp3');
player.loop = true;
player.volume = 0.6;

let started = false, on = true, paused = false;

function update() {
  if (started && on && !paused) player.play().catch(() => {});
  else player.pause();
}

export function unlock() { started = true; update(); }
export function setSound(enabled: boolean, pause: boolean) { on = enabled; paused = pause; update(); }
export function setMood(_m: Mood) {}
export function chime() {}
export function boom() {}