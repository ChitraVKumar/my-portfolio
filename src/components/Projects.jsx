import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { PROJECTS } from "../constants";
import ProjectVisual from "./ProjectVisual";
import { Reveal, Section } from "./ui";

const Projects = () => (
  <Section
    id="projects"
    number="02"
    label="Selected work"
    title="Data projects, start to finish"
    intro="Each one follows the same path I use at work: a real question, a pipeline I built, and a result I can measure."
  >
    <div className="space-y-6">
      {PROJECTS.map((project, i) => (
        <Reveal key={project.title}>
          <article className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)] lg:grid-cols-12">
            {/* Visual panel — alternates sides on large screens for rhythm */}
            <div className={`relative border-line bg-paper p-8 lg:col-span-5 ${i % 2 ? "lg:order-2 lg:border-l" : "border-b lg:border-b-0 lg:border-r"}`}>
              <span className="label">{String(i + 1).padStart(2, "0")} / {project.tag}</span>
              <div className="mt-4 h-44 transition-transform duration-500 group-hover:scale-[1.03]">
                <ProjectVisual type={project.visual} />
              </div>
            </div>

            <div className="flex flex-col p-8 lg:col-span-7 lg:p-10">
              <h3 className="font-display text-3xl font-semibold tracking-tight">{project.title}</h3>

              <dl className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
                <div>
                  <dt className="label mb-2">Problem</dt>
                  <dd className="leading-relaxed text-muted">{project.problem}</dd>
                </div>
                <div>
                  <dt className="label mb-2">What I built</dt>
                  <dd className="leading-relaxed text-muted">{project.built}</dd>
                </div>
              </dl>

              <p className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-accent/10 px-4 py-2 font-display font-semibold text-accent">
                <span className="label text-accent">Result</span> {project.result}
              </p>
              {project.note && <p className="mt-3 text-xs italic text-muted">{project.note}</p>}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm font-semibold">
                  {project.links.code && (
                    <a href={project.links.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent">
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.links.demo && (
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent">
                      Live demo <FiArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Projects;
