import { EXPERIENCES } from "../constants";
import { Reveal, Section } from "./ui";

const Experience = () => (
  <Section id="experience" number="03" label="Experience" title="QA to web to data: 7+ years in tech">
    <ol>
      {EXPERIENCES.map((job) => (
        // <ol> may only contain <li>, so the animation wrapper goes inside it.
        <li key={job.company} className="border-t border-line">
          <Reveal className="grid gap-4 py-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs text-muted">{job.years}</p>
              <p className="label mt-2">{job.location}</p>
            </div>
            <div className="lg:col-span-9">
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <ul className="mt-5 grid gap-3 text-muted md:grid-cols-2 md:gap-x-10">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 text-accent">→</span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.technologies.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
