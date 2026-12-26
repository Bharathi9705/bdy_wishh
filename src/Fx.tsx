import { useEffect, useRef } from 'react';
import { boom } from './audio';
type K = 'lantern'|'petal'|'heart'|'orb'|'star'|'spark'|'rocket';
type P = { k: K; x: number; y: number; vx: number; vy: number; s: number; life: number; c: string };
const PINK = '#ff8fcf', BLUE = '#8fd8ff';
export default function Fx({ fireworks = false }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = ref.current!, g = cv.getContext('2d')!, R = Math.random;
    let W = 0, H = 0, raf = 0, f = 0, parts: P[] = [], last = 0;
    const size = () => { const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; cv.width = W*d; cv.height = H*d; g.setTransform(d,0,0,d,0,0); };
    size(); addEventListener('resize', size);
    const add = (k: K, x: number, y: number, vx: number, vy: number, s: number, c: string, life = 12000) => parts.push({ k, x, y, vx, vy, s, c, life });
    const lantern = (y: number) => add('lantern', R()*W, y, (R()-.5)*.08, -.1-R()*.18, 4+R()*R()*13, '#ffb55c');
    const petal = (y: number) => add('petal', R()*W*1.2-W*.2, y, .1+R()*.25, .22+R()*.3, 4+R()*4, R()<.5 ? '#ffc4e1' : '#ff93c9');
    for (let i = 0; i < 12; i++) { lantern(R()*H); petal(R()*H); }
    const stars = Array.from({ length: 70 }, () => [R(), R()*.55, R()*1.4+.3, R()*6]);
    // a rocket climbs slowly, then opens into a soft, slowly falling bloom
    const firework = (wait = 0) => add('rocket', W*(.12+R()*.76), H+20+wait, 0, -H/95, 2+R()*3, [PINK,BLUE,'#ffe3a3','#c9a8ff'][Math.floor(R()*4)], 3000);
    const burst = (p: P) => {
      boom();
      for (let i = 0; i < 90; i++) { const a = i/90*6.283 + R()*.07, v = (i%3 === 0 ? 2 : i%3 === 1 ? 3.6 : 4.8) + R()*.4; add('spark', p.x, p.y, Math.cos(a)*v, Math.sin(a)*v, 2, i%9 ? p.c : '#fff', 130+R()*40); }
    };
    if (fireworks) [0, 260, 520].forEach(firework);
    const loop = (t = 0) => {
      const k = last ? Math.min(3, (t - last) / 16.67) : 1; last = t;
      const before = f; f += k;
      const every = (n: number, at = 0) => Math.floor((f - at) / n) > Math.floor((before - at) / n); g.clearRect(0,0,W,H);
      for (const [x,y,r,p] of stars) { g.globalAlpha = .2+.6*Math.abs(Math.sin(f/90+p)); g.fillStyle = '#fff'; g.fillRect(x*W, y*H, r, r); }
      if (every(110)) lantern(H+30);
      if (every(60)) petal(-10);
      if (every(150)) add('orb', R()*W, H+10, (R()-.5)*.1, -.1-R()*.12, 2+R()*3, R()<.5 ? PINK : BLUE);
      if (every(420, 60)) add('star', R()*W*.8, R()*H*.25, 9, 4, 2, '#fff', 70);
      if (fireworks && every(120)) firework();
      parts = parts.filter(p => (p.life -= k) > 0 && (p.k === 'rocket' || (p.y < H+40 && p.y > -40)));
      for (const p of parts) {
        p.x += (p.vx + (p.k === 'petal' ? Math.sin((f+p.s*40)/90)*.3 : 0))*k; p.y += p.vy*k;
        if (p.k === 'spark') { const drag = Math.pow(.962, k); p.vx *= drag; p.vy = p.vy*drag + .022*k; }
        if (p.k === 'rocket' && p.y < H*p.s/13) { p.life = 0; burst(p); continue; }
        const s = p.s;
        g.save(); g.translate(p.x, p.y); g.globalAlpha = Math.min(1, p.life/50); g.fillStyle = g.strokeStyle = p.c; g.shadowColor = p.c;
        g.shadowBlur = p.k === 'petal' ? 0 : p.k === 'lantern' ? s*2.5 : 12; g.beginPath();
        if (p.k === 'lantern') { g.moveTo(-s*.7,-s); g.quadraticCurveTo(0,-s*1.3,s*.7,-s); g.lineTo(s*.5,s); g.lineTo(-s*.5,s); g.fill(); g.fillStyle = '#fff3c4'; g.fillRect(-s*.3,s*.45,s*.6,s*.4); }
        else if (p.k === 'petal') { g.rotate((f+s*30)/110); g.scale(1, Math.cos((f+s*20)/90)*.5+.6); g.ellipse(0,0,s,s*.6,0,0,7); g.fill(); }
        else if (p.k === 'heart') { g.moveTo(0,s); g.bezierCurveTo(-2*s,-s*.3,-s*.6,-s*1.5,0,-s*.4); g.bezierCurveTo(s*.6,-s*1.5,2*s,-s*.3,0,s); g.fill(); }
        else if (p.k === 'rocket') { g.lineWidth = 2.5; g.moveTo(0,0); g.lineTo(0,26); g.stroke(); }
        else if (p.k === 'star' || p.k === 'spark') { g.lineWidth = 2; g.moveTo(0,0); g.lineTo(-p.vx*(p.k === 'star' ? 12 : 6), -p.vy*(p.k === 'star' ? 12 : 6)); g.stroke(); }
        else { g.arc(0,0,s,0,7); g.fill(); }
        g.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [fireworks]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-10 h-full w-full" />;
}
