import { ABOUT_TEXT, CERTIFICATIONS, EDUCATION } from "../constants";
import { Reveal, Section } from "./ui";

// The portrait now lives in the hero, so About is text + credentials only.
const About = () => (
  <Section id="about" number="05" label="About" title="An analyst who automates her own reporting">
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
        {ABOUT_TEXT.map((para, i) => (
          <p key={i} className={i === 0 ? "text-ink" : ""}>{para}</p>
        ))}
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-5">
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="bg-paper p-6">
              <p className="label">{edu.years}</p>
              <p className="mt-3 font-display text-lg font-semibold">{edu.degree}</p>
              <p className="text-sm text-muted">{edu.school}</p>
              <p className="mt-2 font-mono text-xs text-accent">{edu.detail}</p>
            </div>
          ))}
          <div className="bg-paper p-6">
            <p className="label">Certified</p>
            <p className="mt-3 text-sm">{CERTIFICATIONS.join(" · ")}</p>
          </div>
        </div>
      </Reveal>
    </div>
  </Section>
);

export default About;
