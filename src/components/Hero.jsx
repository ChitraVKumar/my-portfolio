import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { PROFILE, STATS } from "../constants";
import DashboardCard from "./DashboardCard";
import { CountUp } from "./ui";

const fadeUp = (delay = 0) => ({
  initial: { y: 16, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
  const [before, highlight, after] = PROFILE.headline;

  return (
    <section id="top" className="pb-16 pt-12 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...fadeUp(0)} className="label mb-8 flex flex-wrap items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-ink">{PROFILE.status}</span>
            <span>/ {PROFILE.role}</span>
          </motion.p>

          {/* Lesson: big type + tight letter-spacing is most of what makes a site feel "designed". */}
          <motion.h1
            {...fadeUp(0.05)}
            className="font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl xl:text-[4.25rem]"
          >
            {before}
            <span className="text-accent">{highlight}</span>
            {after}
          </motion.h1>

          <motion.p {...fadeUp(0.12)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            {PROFILE.summary}
          </motion.p>

          <motion.div {...fadeUp(0.18)} className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              See my work <FiArrowRight />
            </a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FiDownload /> Resume
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <DashboardCard />
        </div>
      </div>

      {/* Stats: hairline grid, numbers count up when they scroll into view. */}
      <motion.dl
        {...fadeUp(0.3)}
        className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          // flex-col-reverse: <dt> must come first in the HTML, but the number should show on top.
          <div key={stat.label} className="flex flex-col-reverse bg-paper p-6 lg:p-8">
            <dt className="label mt-3">{stat.label}</dt>
            <dd className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
};

export default Hero;
