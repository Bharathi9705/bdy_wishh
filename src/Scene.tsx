import { AnimatePresence, motion } from 'framer-motion';

// One painted world per page. The next one opens as a growing circle of light.
const BG = ['night', 'night', 'night', 'night', 'night'];

export default function Scene({ page }: { page: number }) {
  return <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#1b1240]">
    <AnimatePresence initial={false}>
      <motion.div key={page} className="absolute inset-0"
        initial={{ clipPath: 'circle(0% at 50% 60%)', zIndex: 2 }}
        animate={{ clipPath: 'circle(125% at 50% 60%)', zIndex: 1 }}
        exit={{ opacity: .99, zIndex: 0 }}
        transition={{ duration: 1.8, ease: [0.7, 0, 0.2, 1] }}>
        {BG[page] === 'main' ? <div className="flex h-full w-full">
          {['hidden -scale-x-100 landscape:block', '', 'hidden -scale-x-100 landscape:block'].map((c, i) =>
            <img key={i} src="/bg/main.jpg" alt="" className={`h-full w-full min-w-0 flex-1 object-cover ${c}`} />)}
        </div> : <motion.div className="absolute inset-0" initial={{ scale: 1.45, rotate: 3 }} animate={{ scale: 1.04, rotate: 0 }} transition={{ duration: 2.8, ease: [0.2, 0.7, 0.2, 1] }}>
          <img src={`/bg/${BG[page]}.jpg`} alt="" className="kenburns h-full w-full object-cover" />
        </motion.div>}
      </motion.div>
    </AnimatePresence>
    {BG[page] !== 'main' && <div className="rays z-[3]" />}
    {BG[page] !== 'main' && ['12%', '34%'].map((top, i) => <div key={top} className="mist z-[3]" style={{ top, animationDelay: `${i * -35}s` }} />)}
    <div key={page} className="absolute inset-0 z-[3]">
      <span className="comet" style={{ top: '6%', animationDelay: '.6s' }} />
      <span className="comet thin" style={{ top: '18%', animationDelay: '3.5s' }} />
    </div>
    <div className="absolute inset-0 z-[3] shadow-[inset_0_0_90px_20px_#0a052680]" />
  </div>;
}
