import profilePic from "../assets/chitra.jpg";
import { ABOUT_TEXT, CERTIFICATIONS, EDUCATION } from "../constants";
import { Reveal, Section } from "./ui";

const About = () => (
  <Section id="about" number="05" label="About" title="An analyst who automates her own reporting">
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <img
          src={profilePic}
          alt="Portrait of Chitra V Kumar"
          loading="lazy"
          className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover grayscale transition duration-500 hover:grayscale-0"
        />
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-8">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {ABOUT_TEXT.map((para, i) => (
            <p key={i} className={i === 0 ? "text-ink" : ""}>{para}</p>
          ))}
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="bg-paper p-6">
              <p className="label">{edu.years}</p>
              <p className="mt-3 font-display text-lg font-semibold">{edu.degree}</p>
              <p className="text-sm text-muted">{edu.school}</p>
              <p className="mt-2 font-mono text-xs text-accent">{edu.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          <span className="label mr-2">Certified</span>
          {CERTIFICATIONS.join(" · ")}
        </p>
      </Reveal>
    </div>
  </Section>
);

export default About;
