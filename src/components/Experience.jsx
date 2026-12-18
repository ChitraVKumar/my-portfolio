import { EXPERIENCES } from "../constants";
import SectionTitle from "./SectionTitle";

const Experience = () => {
  return (
    <section id="experience" className="border-b border-neutral-900 pb-16">
      <SectionTitle number="02" eyebrow="Experience" title="Where I've made an impact" />
      {/* Lesson: <ol> tells screen readers this is an ordered timeline, newest first. */}
      <ol className="space-y-12">
        {EXPERIENCES.map((job) => (
          <li key={job.company} className="flex flex-wrap gap-y-2">
            <p className="w-full font-mono text-sm text-neutral-500 lg:w-1/4">{job.years}</p>
            <div className="w-full lg:w-3/4">
              <h3 className="text-lg font-semibold text-white">
                {job.role} <span className="text-cyan-300">· {job.company}</span>
              </h3>
              <p className="mb-4 text-sm text-neutral-500">{job.location}</p>
              <ul className="mb-4 list-disc space-y-2 pl-5 text-neutral-400 marker:text-neutral-600">
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {job.technologies.map((tech) => (
                  <span key={tech} className="rounded bg-neutral-900 px-2 py-1 text-xs font-medium text-cyan-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
