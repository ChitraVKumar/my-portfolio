import { motion } from "framer-motion";

// Lesson: when every section repeated the same heading markup, a style change
// meant editing 6 files. One small reusable component fixes that.
const SectionTitle = ({ number, eyebrow, title }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="mb-12 mt-24"
  >
    <p className="mb-2 font-mono text-xs uppercase tracking-widest text-cyan-300">
      {number} — {eyebrow}
    </p>
    <h2 className="text-3xl font-semibold tracking-tight text-white lg:text-4xl">{title}</h2>
  </motion.div>
);

export default SectionTitle;
