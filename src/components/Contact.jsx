import { PROFILE } from "../constants";
import SectionTitle from "./SectionTitle";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

// Lesson: contact details must be clickable. Plain text makes people copy-paste,
// and many simply won't. (Phone number deliberately left off: public numbers
// attract spam calls; recruiters will get it from your resume.)
const Contact = () => {
  return (
    <section id="contact" className="pb-24">
      <SectionTitle number="05" eyebrow="Contact" title="Let's talk about your data problems." />
      <p className="mb-8 max-w-xl text-neutral-400">
        I&apos;m open to Data Analyst and BI Analyst roles. The fastest way to reach me is email.
      </p>
      <a
        href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Chitra`}
        className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-5 py-3 font-semibold text-neutral-950 transition hover:bg-cyan-300"
      >
        <FiMail /> {PROFILE.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-6 text-neutral-400">
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
          <FaLinkedin /> LinkedIn
        </a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
          <FaGithub /> GitHub
        </a>
        {PROFILE.location && <span>{PROFILE.location}</span>}
      </div>
      <p className="mt-16 text-sm text-neutral-600">© {new Date().getFullYear()} {PROFILE.name}</p>
    </section>
  );
};

export default Contact;
