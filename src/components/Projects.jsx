import { PROJECTS } from "../constants";
import SectionTitle from "./SectionTitle";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Projects = () => {
  return (
    <section id="projects" className="border-b border-neutral-900 pb-16">
      <SectionTitle number="03" eyebrow="Projects" title="Data projects, start to finish" />
      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-950/60 p-6 transition hover:border-neutral-600"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">{project.tag}</p>
            <h3 className="mb-4 mt-2 text-xl font-semibold text-white">{project.title}</h3>

            {/* Lesson: Problem → Built → Result is how interviewers will ask you about it too. */}
            <dl className="flex-1 space-y-3 text-sm text-neutral-400">
              <div>
                <dt className="font-semibold text-neutral-300">Problem</dt>
                <dd>{project.problem}</dd>
              </div>
              <div>
                <dt className="font-semibold text-neutral-300">What I built</dt>
                <dd>{project.built}</dd>
              </div>
            </dl>

            <p className="my-5 rounded-lg bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-300">
              {project.result}
            </p>

            <div className="mb-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded bg-neutral-900 px-2 py-1 text-xs text-neutral-300">
                  {tech}
                </span>
              ))}
            </div>

            {/* Links only render once you've filled them in constants/index.js */}
            <div className="flex gap-4 text-sm">
              {project.links.code && (
                <a href={project.links.code} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-1 text-neutral-300 hover:text-white">
                  <FaGithub /> Code
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-1 text-neutral-300 hover:text-white">
                  <FiExternalLink /> Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
