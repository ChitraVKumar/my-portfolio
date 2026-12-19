import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { PROFILE } from "../constants";
import { Reveal } from "./ui";

// Phone number deliberately left off: public numbers attract spam calls;
// recruiters will get it from your resume.
const Contact = () => {
  const links = [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: "LinkedIn", value: "/in/codewithchitra", href: PROFILE.linkedin },
    { label: "GitHub", value: "/ChitraVKumar", href: PROFILE.github },
    { label: "Resume", value: "Download PDF", href: PROFILE.resumeUrl },
  ];

  return (
    <section id="contact" className="border-t border-line py-20 lg:py-28">
      <Reveal>
        <p className="label">06 — Contact</p>
        <h2 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] lg:text-8xl">
          Got data that should be <span className="text-accent">working harder?</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg text-muted">
          I&apos;m open to Data Analyst and BI Analyst roles. Email is the fastest way to reach me.
        </p>
        <a href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Chitra`} className="btn-primary mt-10">
          <FiMail /> Say hello
        </a>
      </Reveal>

      <div className="mt-20 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group bg-paper p-6 transition-colors hover:bg-surface"
          >
            <p className="label flex items-center justify-between">
              {l.label}
              <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
            <p className="mt-3 truncate font-medium">{l.value}</p>
          </a>
        ))}
      </div>

      <footer className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
        <p>{PROFILE.name} — {PROFILE.role}</p>
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </section>
  );
};

export default Contact;
