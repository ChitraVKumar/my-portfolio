import { PROFILE, STATS } from "../constants";
import profilePic from "../assets/chitra.jpg";
import { motion } from "framer-motion";

// Lesson: entrance animations should be short and subtle.
// Before, the hero took ~2.2s to appear; now everything is visible in under 0.6s.
const fadeUp = (delay = 0) => ({
  initial: { y: 16, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.4, delay },
});

const Hero = () => {
  return (
    <section id="top" className="border-b border-neutral-900 pb-16 pt-32">
      <div className="flex flex-wrap items-center">
        <div className="w-full lg:w-3/5">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.p {...fadeUp(0)} className="mb-4 text-sm uppercase tracking-widest text-cyan-300">
              {PROFILE.name} · {PROFILE.role}
            </motion.p>

            <motion.h1
              {...fadeUp(0.05)}
              className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p {...fadeUp(0.1)} className="my-6 max-w-xl text-lg font-light text-neutral-400">
              {PROFILE.summary}
            </motion.p>

            {/* Lesson: always give the visitor a next step. */}
            <motion.div {...fadeUp(0.15)} className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="rounded-md bg-cyan-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300"
              >
                See my work
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-neutral-700 px-5 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-400"
              >
                Download resume
              </a>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 w-full lg:mt-0 lg:w-2/5 lg:pl-8">
          <motion.img
            {...fadeUp(0.2)}
            className="mx-auto w-64 rounded-2xl object-cover sm:w-80 lg:w-full lg:max-w-sm"
            src={profilePic}
            alt="Portrait of Chitra V Kumar"
          />
        </div>
      </div>

      {/* Lesson: the stats row is what a recruiter remembers after 6 seconds. */}
      <motion.dl
        {...fadeUp(0.25)}
        className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-neutral-800 bg-neutral-800 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-neutral-950/80 p-6">
            <dt className="text-xs uppercase tracking-wider text-neutral-500">{stat.label}</dt>
            <dd className="mt-2 text-3xl font-semibold text-white">{stat.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
};

export default Hero;
