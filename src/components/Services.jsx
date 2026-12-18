import { PROCESS, SERVICES } from "../constants";
import { Reveal, Section } from "./ui";

const Services = () => (
  <Section
    id="services"
    number="01"
    label="What I do"
    title="Analyse. Visualise. Automate."
    intro="Three things I'm hired for, and the proof that I've done each of them for real."
  >
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08} className="group flex flex-col bg-paper p-8 transition-colors hover:bg-surface">
          <p className="label">0{i + 1}</p>
          <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-2 font-medium">{s.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{s.description}</p>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="text-accent transition-transform group-hover:translate-x-0.5">→</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {s.tools.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <p className="border-t border-line pt-5 font-mono text-[11px] text-accent">{s.proof}</p>
          </div>
        </Reveal>
      ))}
    </div>

    {/* How I work: four steps */}
    <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {PROCESS.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.06} className="border-t border-ink pt-5">
          <p className="label">Step 0{i + 1}</p>
          <h4 className="mt-3 font-display text-lg font-semibold">{step.title}</h4>
          <p className="mt-2 text-sm text-muted">{step.text}</p>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Services;
