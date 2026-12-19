// Lesson: until you have real screenshots (Phase 3), a simple abstract chart that hints
// at the project's technique looks far better than a stock photo. Only real numbers, never invented ones.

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

// Real figures from the TutorLens README (simulated, anonymised data):
// student S08's monthly average, and the three weakest topics.
const TutorLens = () => {
  const months = [
    { m: "Oct", v: 52.5 },
    { m: "Nov", v: 42.2 },
    { m: "Dec", v: 38.4 },
  ];
  const topics = [
    { t: "Word problems", v: 32 },
    { t: "Area of polygons", v: 35 },
    { t: "Surface area", v: 35 },
  ];
  const x = (i) => 24 + i * 52;
  const y = (v) => 140 - (v - 30) * 4;
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full">
      <text x="16" y="20" className="fill-muted font-mono text-[9px]">S08 MONTHLY AVG</text>
      <line x1="16" x2="140" y1="150" y2="150" className="stroke-line" />
      <polyline points={months.map((d, i) => `${x(i)},${y(d.v)}`).join(" ")} fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinejoin="round" />
      {months.map((d, i) => (
        <g key={d.m}>
          <circle cx={x(i)} cy={y(d.v)} r="4" className="fill-accent" />
          <text x={x(i)} y={y(d.v) - 9} textAnchor="middle" className="fill-ink font-mono text-[10px]">{d.v}%</text>
          <text x={x(i)} y="166" textAnchor="middle" className="fill-muted font-mono text-[9px]">{d.m}</text>
        </g>
      ))}
      <text x="160" y="20" className="fill-muted font-mono text-[9px]">WEAKEST TOPICS</text>
      {topics.map((d, i) => (
        <g key={d.t} transform={`translate(160 ${38 + i * 40})`}>
          <text y="0" className="fill-ink font-mono text-[9px]">{d.t}</text>
          <rect y="6" width="124" height="10" rx="3" className="fill-ink/10" />
          <rect y="6" width={(124 * d.v) / 100} height="10" rx="3" className="fill-ink/60" />
          <text x="124" y="0" textAnchor="end" className="fill-muted font-mono text-[9px]">{d.v}%</text>
        </g>
      ))}
    </svg>
  );
};

const VISUALS = { sentiment: Sentiment, clusters: Clusters, tutorlens: TutorLens };

const ProjectVisual = ({ type }) => {
  const Visual = VISUALS[type];
  return Visual ? <Visual /> : null;
};

export default ProjectVisual;
