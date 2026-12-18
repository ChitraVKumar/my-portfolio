import { SKILL_GROUPS } from "../constants";
import { Reveal, Section } from "./ui";

const Techs = () => (
  <Section
    id="skills"
    number="04"
    label="Toolkit"
    title="What I work with"
    intro="Grouped the way a job description is, so you can check me against yours."
  >
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {SKILL_GROUPS.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 0.06} className="h-full bg-paper p-8">
          <h3 className="font-display text-xl font-semibold">{group.title}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <li key={skill} className="rounded-md bg-ink/5 px-2.5 py-1 text-sm">{skill}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Techs;
