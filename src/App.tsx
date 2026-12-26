import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import Scene from './Scene';
import Fx from './Fx';
import Butterflies from './Butterflies';
import Scrap, { Flowers } from './Scrap';
import { LETTER, ADVICE, WISH, FINAL } from './letters';
import { chime, setMood, setSound, unlock, type Mood } from './audio';

const BIRTHDAY = Date.parse('2026-12-27T07:00:00+05:30');
// Local testing only (removed from production builds): ?test=10 unlocks in 10 seconds
const test = import.meta.env.DEV ? new URLSearchParams(location.search).get('test') : null;
const TARGET = test ? Date.now() + Number(test) * 1000 : BIRTHDAY;

const MOODS: Mood[] = ['night','celebrate','letter','letter','finale'];
const read = () => { try { return localStorage.getItem('sound') !== 'off'; } catch { return true; } };

/** Server time (from the Date header) protects against a wrong phone clock. */
function useNow() {
  const offset = useRef(0);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!import.meta.env.DEV) fetch(`/?t=${Date.now()}`, { method: 'HEAD', cache: 'no-store' }).then(r => {
      const d = Date.parse(r.headers.get('date') ?? '');
      if (d && !r.headers.get('age')?.match(/[1-9]/) && Math.abs(d - Date.now()) > 5000) offset.current = d - Date.now();
    }).catch(() => {});
    const id = setInterval(() => setNow(Date.now() + offset.current), 250);
    return () => clearInterval(id);
  }, []);
  return now;
}

const Title = ({ text, className = '' }: { text: string; className?: string }) =>
  <motion.h1 className={`title ${className}`} initial="a" animate="b" transition={{ staggerChildren: .09 }}>
    {text.split(' ').map((w, i) => <motion.span key={i} className={`mr-[.3em] inline-block ${/\p{Extended_Pictographic}/u.test(w) ? '' : 'grad'}`} variants={{ a: { opacity: 0, y: 30, scale: .7 }, b: { opacity: 1, y: 0, scale: 1 } }}>{w}</motion.span>)}
  </motion.h1>;
const Btn = ({ children, onClick, disabled, pulse }: { pulse?: boolean; children: ReactNode; onClick: () => void; disabled?: boolean }) =>
  <motion.button className={`btn shrink-0 ${pulse ? 'pulse' : ''}`} whileTap={{ scale: .95 }} disabled={disabled} onClick={onClick}>{children}</motion.button>;
const Lines = ({ text }: { text: string }) => <>{text.split('\n').map((l, i) => <p key={i} className="mb-3">{l}</p>)}</>;

function Typed({ text, onDone }: { text: string; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  const end = useRef<HTMLSpanElement>(null);
  const done = n >= text.length;
  useEffect(() => {
    if (done) { onDone(); return; }
    const id = setTimeout(() => setN(v => v + 2), 45);
    end.current?.scrollIntoView({ block: 'nearest' });
    return () => clearTimeout(id);
  }, [n, done]);
  return <>
    <Lines text={text.slice(0, n)} /><span ref={end} />
    {!done && <button className="sticky bottom-2 ml-auto block rounded-full bg-violet-200 px-4 py-1 text-sm" onClick={() => setN(text.length)}>Show full letter</button>}
  </>;
}

function Countdown({ left }: { left: number }) {
  const s = Math.max(0, Math.ceil(left / 1000));
  const units = [['Days', s / 86400], ['Hours', s / 3600 % 24], ['Minutes', s / 60 % 60], ['Seconds', s % 60]] as const;
  return <>
    <Title text="Hey Srikanth!" className="text-3xl sm:text-5xl" />
    <p className="chip text-lg">Something for you...</p>
    <div className="grid w-full max-w-2xl grid-cols-4 gap-2 sm:gap-5" role="timer">
      {units.map(([label, v]) => { const d = String(Math.floor(v)).padStart(2, '0'); return <div key={label} className="card py-5 sm:py-8">
        <div className="relative h-10 overflow-hidden sm:h-20"><AnimatePresence initial={false}>
          <motion.span key={d} className="digit absolute inset-0 text-3xl !leading-[2.5rem] sm:text-6xl sm:!leading-[5rem]" initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }}>{d}</motion.span>
        </AnimatePresence></div>
        <div className="mt-1 text-[11px] sm:text-sm">{label}</div></div>; })}
    </div>
    <p className="chip">Just a little moment!!</p>
  </>;
}

const EASE = [0.65, 0, 0.35, 1] as const;
type Stage = 'closed' | 'opening' | 'read' | 'closing';

function Letter({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<Stage>('closed');
  useEffect(() => {
    if (stage === 'opening') { const id = setTimeout(() => setStage('read'), 2900); return () => clearTimeout(id); }
    if (stage === 'closing') { const id = setTimeout(() => setStage('closed'), 2400); return () => clearTimeout(id); }
  }, [stage]);
  const open = stage === 'opening', closing = stage === 'closing';
  if (stage === 'read') return <motion.div className="flex min-h-0 w-full flex-1 flex-col items-center gap-3" style={{ transformPerspective: 1200, transformOrigin: 'top' }}
    initial={{ rotateX: -85, scale: .7, opacity: 0 }} animate={{ rotateX: 0, scale: 1, opacity: 1 }} transition={{ duration: 1.3, ease: EASE }}>
    <Scrap to="to my dear friend"><div className="scroll flex-1"><Typed text={LETTER} onDone={() => {}} /></div></Scrap>
    <Btn onClick={() => { chime(); setStage('closing'); }}>Close letter</Btn>
  </motion.div>;
  // The envelope: opening = seal breaks, flap lifts, letter rises. Closing plays it backwards.
  const up = { y: -135, scale: 1.06 }, down = { y: 0, scale: 1 };
  return <>
    <Title text="A little wish from me to you..." className="text-2xl sm:text-4xl" />
    <motion.div className="relative mb-6 mt-36 h-48 w-72 shrink-0 drop-shadow-2xl" style={{ perspective: 900 }}
      initial={{ scale: .6, rotate: -8, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1, y: [0, -8, 0] }} transition={{ y: { repeat: Infinity, duration: 5 }, duration: 1 }}>
      <div className="kraft-dark absolute inset-0 rounded-md" />
      <motion.div className="scrap absolute inset-x-5 top-3 h-40 p-3 text-center" initial={closing ? up : down} animate={open ? up : down}
        transition={{ delay: open ? 1.5 : 0, duration: 1.2, ease: EASE }} style={{ zIndex: 1 }}>
        <div className="text-xs tracking-[.5em]">HAPPY</div><div className="text-4xl italic">Birthday</div>
      </motion.div>
      <div className="kraft absolute inset-0 z-[2] rounded-md" style={{ clipPath: 'polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)' }} />
      <motion.div className="kraft-dark absolute inset-x-0 top-0 h-28 origin-top" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }}
        initial={closing ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 3 }} animate={open ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 3 }}
        transition={{ rotateX: { delay: open ? .5 : 1.2, duration: 1, ease: EASE }, zIndex: { delay: open ? 1 : 1.7 } }} />
      <motion.span className="seal" initial={false} animate={open ? { scale: 2.2, opacity: 0, rotate: 40 } : { scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: .6, delay: closing ? 1.9 : 0 }}>S</motion.span>
      {stage === 'closed' && <motion.button className="absolute inset-0 z-10 flex items-end justify-center pb-3" whileTap={{ scale: .95 }} onClick={() => { chime(); setStage('opening'); onOpen(); }}>
        <span className="strip px-4 py-2 text-base text-[#4a3826]">Open Your Letter</span>
      </motion.button>}
      <Flowers className="-right-6 bottom-0 z-[4] h-36 rotate-[18deg]" />
    </motion.div>
  </>;
}

function Advice() {
  const [full, setFull] = useState(false);
  const head = !full;
  return <>
    {head && <><Title text="Okay... Ippo Konjam Advice! 😂" className="text-xl sm:text-3xl" /><p className="chip">Friend ah solren, thappa eduthukadha!</p></>}
    <Scrap to="a note from your friend" grow={full} compact={full}>
    <motion.div layout="position" className={full ? 'scroll flex-1' : ''}>
      {(full ? ADVICE : ADVICE.slice(0, ADVICE.indexOf('la kedaipa') + 10) + '...').split('\n').map((l, i) =>
        <motion.p key={`${full}${i}`} className="mb-3" initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: .3 + i * .45, duration: .7 }}>{l}</motion.p>)}
    </motion.div>
    <motion.button layout="position" className="btn mx-auto mt-3 flex shrink-0 items-center gap-2" onClick={() => { chime(); setFull(!full); }}>
      {full ? <><X size={16}/> Close letter</> : 'Show Full Letter'}
    </motion.button>
  </Scrap>
  </>;
}

export default function App() {
  const left = TARGET - useNow();
  const unlocked = left <= 0;
  const [page, setPage] = useState(unlocked ? 1 : 0);
  const [entered, setEntered] = useState(false);
  const [opened, setOpened] = useState(false);
  const [flash, setFlash] = useState(0);
  const [replay, setReplay] = useState(0);
  const [sound, setOn] = useState(read);
  const go = (p: number) => { setFlash(f => f + 1); setOpened(false); setPage(p); };

  useEffect(() => { if (unlocked && page === 0) go(1); }, [unlocked, page]);
  useEffect(() => { setMood(MOODS[page]); if (flash) chime(); }, [page, flash]);
  useEffect(() => { setSound(sound, false); try { localStorage.setItem('sound', sound ? 'on' : 'off'); } catch { /* private mode */ } }, [sound]);
  useEffect(() => {
    const move = (e: PointerEvent) => { const r = document.documentElement.style; r.setProperty('--x', String(e.clientX / innerWidth - .5)); r.setProperty('--y', String(e.clientY / innerHeight - .5)); };
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move);
  }, []);

  return <MotionConfig reducedMotion="user">
    <Scene page={entered ? page : 0} />
    <Fx key={replay} fireworks={entered && page !== 2 && page !== 3} />
    <Butterflies />
    <AnimatePresence mode="wait">
      <motion.main key={entered ? page : 'cover'} className="fixed inset-0 z-20 h-[100dvh]" style={{ transformPerspective: 1400 }}
        initial={{ opacity: 0, rotateY: 75, x: '45%', scale: .7 }} animate={{ opacity: 1, rotateY: 0, x: '0%', scale: 1 }}
        exit={{ opacity: 0, rotateY: -75, x: '-45%', scale: .7 }} transition={{ duration: .9, ease: [0.65, 0, 0.35, 1] }}>
        <div className="absolute inset-x-0 bottom-20 top-16 z-20 overflow-y-auto">
          <div className={`mx-auto flex max-w-3xl flex-col items-center gap-3 px-4 py-2 text-center ${page === 2 || page === 3 ? 'h-full justify-center' : 'min-h-full justify-center'}`}>
            {!entered && <>
              <Title text="Something" className="text-3xl sm:text-5xl" />
              <Btn onClick={() => { unlock(); setFlash(f => f + 1); setEntered(true); }}>Open it</Btn></>}
            {entered && <>
            {page === 0 && <Countdown left={left} />}
            {page === 1 && <>
              <Title text="HAPPY 21ST BIRTHDAY, SRIKANTH! ❤️" className="text-3xl sm:text-5xl" />
              <motion.div className="card p-7 sm:text-lg" initial={{ opacity: 0, scale: .9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .9, duration: .9 }}><Sparkles className="mx-auto mb-3 text-pink-200" /><Lines text={WISH} /></motion.div></>}
            {page === 2 && <Letter onOpen={() => setOpened(true)} />}
            {page === 3 && <Advice />}
            {page === 4 && <div key={replay} className="flex flex-col items-center gap-3">
              <motion.div animate={{ scale: [1,1.025,1] }} transition={{ repeat: Infinity, duration: 3 }}><Title text="HAPPY BIRTHDAY ONCE AGAIN, SRIKANTH! ❤️" className="text-2xl sm:text-4xl" /></motion.div>
              <motion.div className="card p-5 sm:px-8" initial="a" animate="b" transition={{ staggerChildren: .55, delayChildren: .8 }}>
                {FINAL.split('\n').map((l, i) => <motion.p key={i} className="mb-2 text-[15px] leading-6" variants={{ a: { opacity: 0, y: 18 }, b: { opacity: 1, y: 0 } }}>{l}</motion.p>)}
              </motion.div>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} className="paper rounded-2xl p-6 text-lg italic">Some memories are special, and some people become a part of them. Thank you for being one of them.</motion.p>
            </div>}
            </>}
          </div>
        </div>
      </motion.main>
    </AnimatePresence>
    {entered && page > 0 && <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-2 bg-gradient-to-t from-[#0a0526] via-[#0a0526cc] to-transparent px-3 pb-[calc(env(safe-area-inset-bottom)+.9rem)] pt-5 sm:px-8">
      <button className="card flex items-center gap-1 !rounded-full px-4 py-3 text-sm disabled:opacity-30 before:hidden after:hidden" disabled={page === 1} onClick={() => go(page - 1)}><ChevronLeft size={16}/>Back</button>
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1.5">{[1,2,3,4].map(i => <motion.span key={i} className="h-1.5 rounded-full" animate={{ width: i === page ? 24 : 6, backgroundColor: i <= page ? '#ff9fd2' : '#ffffff55' }} />)}</div>
        <span className="text-xs tracking-widest">{page}/4</span>
      </div>
      {page < 4 ? <Btn pulse disabled={page === 2 && !opened} onClick={() => go(page + 1)}><span className="flex items-center gap-1">Next<ChevronRight size={16}/></span></Btn>
        : <Btn pulse onClick={() => { chime(); setFlash(f => f + 1); setReplay(r => r + 1); }}><span className="text-sm">Celebrate Again 🎉</span></Btn>}
    </nav>}
    <div className="fixed left-4 top-[calc(env(safe-area-inset-top)+1.3rem)] z-40 text-xs tracking-[.2em] text-pink-100 drop-shadow">for Srikanth</div>
    <button className="card !fixed right-3 top-[calc(env(safe-area-inset-top)+.7rem)] z-40 flex items-center gap-2 !rounded-full px-4 py-2.5 text-xs before:hidden after:hidden" aria-pressed={sound} aria-label={sound ? 'Turn music off' : 'Turn music on'} onClick={() => { unlock(); setOn(!sound); }}>
      <span className="flex h-3.5 items-end gap-[2px]">{[0,1,2].map(i => <i key={i} className="bar" style={{ animationDelay: `${i*.2}s`, animationPlayState: sound ? 'running' : 'paused' }} />)}</span>
      {sound ? 'Music on' : 'Music off'}
    </button>
    {flash > 0 && <div key={flash} aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <motion.div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-pink-100/80 to-transparent" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
      {['top-0', 'bottom-0'].map(e => <motion.div key={e} className={`absolute inset-x-0 bg-[#07031a] ${e}`} initial={{ height: '14%' }} animate={{ height: '0%' }} transition={{ delay: .5, duration: 1.3, ease: 'easeInOut' }} />)}
    </div>}
  </MotionConfig>;
}
