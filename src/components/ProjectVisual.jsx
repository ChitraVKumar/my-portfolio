// Lesson: until you have real screenshots (Phase 3), a simple abstract chart that hints
// at the project's technique looks far better than a stock photo. No fake numbers on them.

// Deterministic "random" so the chart looks the same on every render.
const seeded = (seed) => () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const Sentiment = () => {
  // Donut with three segments: positive / neutral / negative.
  const segs = [
    { pct: 0.48, cls: "stroke-accent" },
    { pct: 0.32, cls: "stroke-ink/25" },
    { pct: 0.2, cls: "stroke-ink/60" },
  ];
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full">
      <g transform="translate(95 90) rotate(-90)">
        {segs.map((s, i) => {
          const el = (
            <circle key={i} r={r} fill="none" strokeWidth="22" className={s.cls}
              strokeDasharray={`${s.pct * c - 3} ${c}`} strokeDashoffset={-offset} />
          );
          offset += s.pct * c;
          return el;
        })}
      </g>
      {["Positive", "Neutral", "Negative"].map((l, i) => (
        <g key={l} transform={`translate(185 ${62 + i * 26})`}>
          <rect width="10" height="10" rx="2" className={["fill-accent", "fill-ink/25", "fill-ink/60"][i]} />
          <text x="18" y="9" className="fill-muted font-mono text-[10px]">{l}</text>
        </g>
      ))}
    </svg>
  );
};

const Clusters = () => {
  const rand = seeded(7);
  const centers = [
    { x: 80, y: 60, cls: "fill-accent" },
    { x: 200, y: 70, cls: "fill-ink/60" },
    { x: 140, y: 130, cls: "fill-ink/25" },
  ];
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full">
      {centers.flatMap((c, ci) =>
        Array.from({ length: 22 }, (_, i) => (
          <circle key={`${ci}-${i}`} r={2.5 + rand() * 2.5} className={c.cls}
            cx={c.x + (rand() - 0.5) * 70} cy={c.y + (rand() - 0.5) * 50} opacity={0.85} />
        ))
      )}
      {centers.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`}>
          <line x1="-6" x2="6" className="stroke-ink" strokeWidth="2" />
          <line y1="-6" y2="6" className="stroke-ink" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
};

const Revenue = () => {
  const bars = [40, 55, 48, 70, 62, 85, 78, 96];
  const bw = 22;
  const gap = 12;
  const x0 = 24;
  const base = 160;
  const pts = bars.map((v, i) => `${x0 + i * (bw + gap) + bw / 2},${base - v * 1.3 - 8}`).join(" ");
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full">
      <line x1="16" x2="290" y1={base} y2={base} className="stroke-line" />
      {bars.map((v, i) => (
        <rect key={i} x={x0 + i * (bw + gap)} y={base - v * 1.3} width={bw} height={v * 1.3} rx="3"
          className={i === bars.length - 1 ? "fill-accent" : "fill-ink/15"} />
      ))}
      <polyline points={pts} fill="none" className="stroke-ink" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};

const VISUALS = { sentiment: Sentiment, clusters: Clusters, revenue: Revenue };

const ProjectVisual = ({ type }) => {
  const Visual = VISUALS[type];
  return Visual ? <Visual /> : null;
};

export default ProjectVisual;
