import { SKILL_GROUPS } from "../constants";
import SectionTitle from "./SectionTitle";

// Lesson: a recruiter reads this section like a checklist against the job ad.
// Plain, grouped text is searchable, scannable and honest; bouncing logos are not.
const Techs = () => {
  return (
    <section id="skills" className="border-b border-neutral-900 pb-16">
      <SectionTitle number="04" eyebrow="Skills" title="What I work with" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="rounded-2xl border border-neutral-800 p-6">
            <h3 className="mb-4 font-semibold text-white">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded bg-neutral-900 px-2 py-1 text-sm text-neutral-300">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Techs;
