import type { ReactNode } from 'react';
export const Flowers = ({ className = '' }) => <svg aria-hidden viewBox="0 0 80 150" className={`pointer-events-none absolute ${className}`}>
  <g stroke="#a58a64" strokeWidth="1.2" fill="none">{[[12,30],[26,14],[40,8],[54,18],[68,34],[20,52],[58,50],[40,36]].map(([x,y], i) => <path key={i} d={`M38 148Q40 90 ${x} ${y}`}/>)}</g>
  {[[12,30],[26,14],[40,8],[54,18],[68,34],[20,52],[58,50],[40,36]].map(([x,y], i) => <g key={i}>{[[0,0],[6,4],[-6,3],[2,-7],[-4,-4],[7,-3]].map(([a,b], j) => <circle key={j} cx={x+a} cy={y+b} r="2.8" fill={j%2 ? '#f6ecd9' : '#dcc59c'}/>)}</g>)}
  <rect x="24" y="112" width="30" height="13" fill="#e4d4b4" opacity=".92" transform="rotate(-6 39 118)"/>
</svg>;
export default function Scrap({ to, children, grow = true, compact = false }: { to: string; children: ReactNode; grow?: boolean; compact?: boolean }) {
  return <div className={`scrap relative flex min-h-0 w-full max-w-xl flex-col p-4 pt-5 ${grow ? 'flex-1' : ''}`}>
    <span className="tape -left-3 -top-2 -rotate-[28deg]" /><span className="tape -bottom-2 -right-3 -rotate-[32deg]" />
    {!compact && <Flowers className="-right-2 top-1 h-28 rotate-12" />}
    <svg aria-hidden viewBox="0 0 260 210" className="pointer-events-none absolute -top-8 left-1/2 z-10 w-28 -translate-x-1/2 drop-shadow-lg">
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c4687f"/><stop offset=".3" stopColor="#ffd0d8"/><stop offset=".55" stopColor="#d9849a"/><stop offset=".8" stopColor="#f7b6c2"/><stop offset="1" stopColor="#b55a72"/></linearGradient>
        <linearGradient id="tail" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stopColor="#c96f86"/><stop offset=".45" stopColor="#ffc9d3"/><stop offset="1" stopColor="#b65b73"/></linearGradient>
      </defs>
      <g><path d="M112 88C92 112 66 150 38 184L66 180L76 204C96 170 116 130 128 98Z" fill="url(#tail)"/>
        <path d="M108 100C92 128 74 156 60 176M118 102C106 132 92 164 82 188" stroke="#a9546a" strokeWidth="2.5" fill="none" opacity=".5"/>
        <path d="M116 68C92 40 52 6 30 8C14 26 4 68 8 100C28 112 80 96 116 86Z" fill="url(#satin)" stroke="#b0596f" strokeWidth="1"/>
        <path d="M114 72C86 56 58 36 36 30C52 52 82 70 114 80ZM114 82C84 82 48 86 22 96C50 98 84 92 114 86Z" fill="#8f3f57" opacity=".45"/>
        <path d="M34 16C58 22 86 46 104 64M16 66C40 62 76 68 102 76" stroke="#ffe3e8" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".75"/></g>
      <g transform="translate(260 0) scale(-1 1)"><path d="M112 88C92 112 66 150 38 184L66 180L76 204C96 170 116 130 128 98Z" fill="url(#tail)"/>
        <path d="M108 100C92 128 74 156 60 176M118 102C106 132 92 164 82 188" stroke="#a9546a" strokeWidth="2.5" fill="none" opacity=".5"/>
        <path d="M116 68C92 40 52 6 30 8C14 26 4 68 8 100C28 112 80 96 116 86Z" fill="url(#satin)" stroke="#b0596f" strokeWidth="1"/>
        <path d="M114 72C86 56 58 36 36 30C52 52 82 70 114 80ZM114 82C84 82 48 86 22 96C50 98 84 92 114 86Z" fill="#8f3f57" opacity=".45"/>
        <path d="M34 16C58 22 86 46 104 64M16 66C40 62 76 68 102 76" stroke="#ffe3e8" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".75"/></g>
      <rect x="110" y="60" width="40" height="42" rx="12" fill="url(#satin)" stroke="#a9546a"/>
      <path d="M120 64Q115 81 121 98M140 64Q145 81 139 98" stroke="#9c4a60" strokeWidth="2" fill="none" opacity=".6"/>
    </svg>
    <div className={`shrink-0 pr-12 text-left ${compact ? 'hidden' : ''}`}>
      <div className="type text-xs tracking-[.6em]">HAPPY</div>
      <div className="script text-5xl leading-none">Birthday</div>
      <div className="strip type mt-1 inline-block px-3 py-1 text-xs">{to}</div>
    </div>
    <div className={`note relative flex min-h-0 flex-1 flex-col ${compact ? '' : 'mt-3'}`}><span className="tape -top-3 left-1/2 -translate-x-1/2" />{children}</div>
  </div>;
}
