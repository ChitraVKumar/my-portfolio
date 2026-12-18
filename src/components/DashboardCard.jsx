import { motion, useReducedMotion } from "framer-motion";

// Lesson: your hero visual should *show* the job. For a developer it's code or apps;
// for an analyst it's a dashboard. Everything here is SVG + CSS: no image to download.
// The trend data is illustrative (and labelled so); the KPI numbers are real resume figures.

const LINE = [72, 70, 66, 67, 58, 52, 47, 38, 33, 26, 22, 18]; // manual hours trending down
const BARS = [62, 78, 54, 88, 71, 94, 83];

const KPIS = [
  { label: "Hours saved / wk", value: "40+" },
  { label: "Data accuracy", value: "95%" },
  { label: "Suppliers tracked", value: "50+" },
];

const W = 300;
const H = 110;
const toPath = (pts) =>
  pts
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * W},${H - (v / 80) * H}`)
    .join(" ");

const DashboardCard = () => {
  const reduce = useReducedMotion();
  const d = toPath(LINE);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-line bg-surface p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]"
        role="img"
        aria-label="Illustrative dashboard showing manual reporting hours falling after automation"
      >
        <div className="mb-4 flex items-center justify-between">
          <p className="font-display text-sm font-semibold">Weekly operations report</p>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> auto-refreshed 06:00
          </span>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-2">
          {KPIS.map((k) => (
            <div key={k.label} className="rounded-lg border border-line p-3">
              <p className="font-mono text-[9px] uppercase tracking-wider text-muted">{k.label}</p>
              <p className="mt-1 font-display text-xl font-semibold">{k.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-4 rounded-lg border border-line p-3">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-muted">Manual reporting hours</p>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-28 w-full overflow-visible" aria-hidden="true">
            {[0.25, 0.5, 0.75].map((f) => (
              <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="stroke-line" strokeDasharray="3 4" />
            ))}
            <motion.path
              d={`${d} L${W},${H} L0,${H} Z`}
              className="fill-accent/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            />
            <motion.path
              d={d}
              fill="none"
              className="stroke-accent"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}
            />
          </svg>
        </div>

        <div className="rounded-lg border border-line p-3">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-muted">Supplier on-time rate</p>
          <div className="flex h-16 items-end gap-2">
            {BARS.map((v, i) => (
              <motion.div
                key={i}
                className={`flex-1 origin-bottom rounded-sm ${i === BARS.length - 2 ? "bg-accent" : "bg-ink/15"}`}
                style={{ height: `${v}%` }}
                initial={{ scaleY: reduce ? 1 : 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.07, ease: "easeOut" }}
              />
            ))}
          </div>
        </div>
        <p className="mt-3 text-right font-mono text-[9px] text-muted">Illustrative dashboard</p>
      </motion.div>

      {/* Floating pipeline chip */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px] shadow-lg sm:flex"
      >
        SAP <span className="text-muted">→</span> Python <span className="text-muted">→</span> Power BI
        <span className="text-emerald-500">✓</span>
      </motion.div>
    </div>
  );
};

export default DashboardCard;
