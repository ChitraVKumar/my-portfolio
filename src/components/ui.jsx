import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Lesson: small reusable building blocks keep every section consistent.

/** Fades children up once, the first time they scroll into view. */
export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Section wrapper: hairline on top, numbered label, big title, optional intro. */
export const Section = ({ id, number, label, title, intro, children }) => (
  <section id={id} className="border-t border-line py-20 lg:py-28">
    <Reveal className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12">
      <p className="label lg:col-span-3 lg:pt-3">
        {number} — {label}
      </p>
      <div className="lg:col-span-9">
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight lg:text-6xl">{title}</h2>
        {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </Reveal>
    {children}
  </section>
);

/**
 * Counts a stat up from 0 when it scrolls into view: "£1M+" → prefix "£", 1, suffix "M+".
 * Respects the visitor's "reduce motion" setting by showing the final value at once.
 */
export const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [, prefix, num, suffix] = value.match(/^([^\d]*)([\d.]+)(.*)$/) || [null, "", value, ""];
  const target = parseFloat(num);
  const [shown, setShown] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce || Number.isNaN(target)) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1200, 1);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {Number.isNaN(target) ? num : shown}
      {suffix}
    </span>
  );
};
