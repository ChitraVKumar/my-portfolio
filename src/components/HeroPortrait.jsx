import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/chitra-portrait.jpg";

// Lesson: one composition answers two questions at once —
// the photo says "who", the pinned KPI card says "what she does".
// KPI figures are real resume numbers; the sparkline is illustrative.

const LINE = [72, 70, 66, 67, 58, 52, 47, 38, 33, 26, 22, 18];
const W = 220;
const H = 56;
const path = LINE.map((v, i) => `${i ? "L" : "M"}${(i / (LINE.length - 1)) * W},${H - (v / 80) * H}`).join(" ");

const KPIS = [
  { label: "Hrs saved / wk", value: "40+" },
  { label: "Accuracy", value: "95%" },
  { label: "Efficiency", value: "+35%" },
];

const HeroPortrait = () => {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto max-w-md pb-16 lg:ml-auto lg:mr-0">
      {/* Accent block behind the photo for depth */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-line bg-accent/10"
      />

      <motion.img
        src={portrait}
        alt="Portrait of Chitra V Kumar"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] w-full rounded-3xl object-cover object-[68%_center] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
      />

      {/* Floating KPI card, pinned over the bottom-left corner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-4 bottom-0 w-[85%] rounded-2xl border border-line bg-surface/95 p-4 shadow-2xl backdrop-blur sm:-left-10"
        role="img"
        aria-label="Key results: 40+ hours saved per week, 95% data accuracy, 35% efficiency improvement"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="font-display text-sm font-semibold">Weekly ops report</p>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> automated
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {KPIS.map((k) => (
            <div key={k.label} className="rounded-lg border border-line px-2.5 py-2">
              <p className="font-mono text-[9px] uppercase tracking-wider text-muted">{k.label}</p>
              <p className="font-display text-lg font-semibold">{k.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-end gap-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-12 flex-1 overflow-visible" aria-hidden="true">
            <motion.path
              d={`${path} L${W},${H} L0,${H} Z`}
              className="fill-accent/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            />
            <motion.path
              d={path}
              fill="none"
              className="stroke-accent"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
            />
          </svg>
          <p className="hidden pb-1 font-mono text-[10px] leading-tight text-muted sm:block">
            manual hours
            <br />
            <span className="text-emerald-500">↓ trending down</span>
          </p>
        </div>
      </motion.div>

      {/* Small pipeline chip, top-left of the photo */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -left-4 top-8 hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[10px] shadow-lg sm:flex sm:-left-10"
      >
        SAP <span className="text-muted">→</span> Python <span className="text-muted">→</span> Power BI
        <span className="text-emerald-500">✓</span>
      </motion.div>
    </div>
  );
};

export default HeroPortrait;
