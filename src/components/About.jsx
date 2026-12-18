import aboutImg from "../assets/graduate.jpg";
import { ABOUT_TEXT, EDUCATION, CERTIFICATIONS } from "../constants";
import SectionTitle from "./SectionTitle";

const About = () => {
  return (
    <section id="about" className="border-b border-neutral-900 pb-16">
      <SectionTitle number="01" eyebrow="About" title="From QA to data analysis" />
      <div className="flex flex-wrap gap-y-10">
        <div className="w-full lg:w-2/5 lg:pr-12">
          <img
            className="mx-auto w-64 rounded-2xl object-cover md:w-80"
            src={aboutImg}
            alt="Chitra at the University of Leicester graduation"
          />
        </div>
        <div className="w-full space-y-4 text-neutral-400 lg:w-3/5">
          {ABOUT_TEXT.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="grid gap-4 pt-6 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="rounded-xl border border-neutral-800 p-4">
                <p className="font-semibold text-white">{edu.degree}</p>
                <p className="text-sm">{edu.school}</p>
                <p className="mt-1 text-sm text-cyan-300">
                  {edu.detail} · {edu.years}
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm">
            <span className="text-neutral-500">Certification: </span>
            {CERTIFICATIONS.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
