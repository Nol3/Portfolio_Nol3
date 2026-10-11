import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, inView } from '../motion';

/** Section heading with the mono eyebrow, title and gradient accent bar. */
export function SectionTitle({
  section,
  title,
  subtitle,
}: {
  section: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className="mb-16"
    >
      <p className="text-blue-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
        {section}
      </p>
      <h2 className="text-4xl md:text-5xl font-bold text-white">{title}</h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-slate-400 leading-relaxed">{subtitle}</p>
      )}
      <span className="title-accent" />
    </motion.div>
  );
}

/** Generic reveal-on-scroll wrapper for arbitrary children. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className={className}
    >
      {children}
    </motion.div>
  );
}
