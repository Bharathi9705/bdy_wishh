// Realistic butterflies: veined gradient wings that flap in 3D and wander along curved paths.
const FORE = 'M50 48C56 22 78 4 95 8C101 16 92 36 82 45C72 53 60 53 50 52Z';
const HIND = 'M50 52C66 52 86 58 86 72C85 86 74 94 66 88C58 82 52 66 50 56Z';
const VEINS = 'M50 50L92 11M50 50L94 22M50 50L86 38M50 50L76 49M50 50L72 14M50 54L83 68M50 54L80 82M50 54L68 86';
const LIST = [ // wing colour, edge, size, top, seconds, delay
  ['#3fb8ff', '#06153f', 74, 18, 23, 0],
  ['#ff9a2e', '#2a0d05', 62, 58, 29, -9],
  ['#ff6fb5', '#3d0b2c', 54, 36, 26, -17],
  ['#a98bff', '#160a3d', 44, 74, 32, -4],
] as const;

export default function Butterflies() {
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-[25] overflow-hidden">
    {LIST.map(([c, edge, size, top, dur, delay], i) => <div key={i} className="bf-path" style={{ top: `${top}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
      <div className="bf" style={{ width: size, height: size, rotate: i % 2 ? '-65deg' : '65deg' }}>
        {[false, true].map(left => <div key={String(left)} className="bf-side" style={{ transform: left ? 'scaleX(-1)' : undefined }}>
          <svg viewBox="0 0 100 100" className="bf-wing">
            <defs><radialGradient id={`w${i}${left}`} cx="50" cy="50" r="52" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset=".28" stopColor={c} /><stop offset=".74" stopColor={c} /><stop offset="1" stopColor={edge} /></radialGradient></defs>
            <g fill={`url(#w${i}${left})`} stroke={edge} strokeWidth="2.5"><path d={FORE} /><path d={HIND} /></g>
            <path d={VEINS} stroke={edge} strokeWidth=".9" fill="none" opacity=".65" />
            <g fill="#fff"><circle cx="92" cy="14" r="1.8" /><circle cx="89" cy="27" r="1.5" /><circle cx="82" cy="71" r="1.7" /><circle cx="76" cy="85" r="1.5" /></g>
          </svg>
        </div>)}
        <svg viewBox="0 0 100 100" className="bf-body"><ellipse cx="50" cy="56" rx="2.6" ry="19" fill="#1c0f18" /><circle cx="50" cy="35" r="3.6" fill="#1c0f18" /><path d="M49 33Q42 20 36 17M51 33Q58 20 64 17" stroke="#1c0f18" strokeWidth="1.2" fill="none" /></svg>
      </div>
    </div>)}
  </div>;
}
