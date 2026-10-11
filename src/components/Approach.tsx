import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { fadeUp, inView, staggerContainer } from '../motion';
import { useLang } from '../i18n/LanguageContext';

const Approach = () => {
  const { t } = useLang();

  return (
    <section id="approach" className="py-24 bg-surface relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orb */}
      <div className="absolute top-1/3 -right-32 w-[420px] h-[420px] bg-blue-600/[0.06] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative">
        <SectionTitle
          section={t.approach.section}
          title={t.approach.title}
          subtitle={t.approach.subtitle}
        />

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {t.approach.steps.map((step, i) => (
            <motion.div
              key={step.n}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group card-glow rounded-2xl p-6 relative overflow-hidden h-full"
            >
              {/* Corner accent on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-500/40 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold font-mono text-white/[0.08] group-hover:text-blue-400/25 transition-colors duration-500">
                  {step.n}
                </span>
                <h3 className="text-white font-semibold text-base group-hover:text-blue-300 transition-colors duration-300">
                  {step.title}
                </h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="mt-14 relative pl-8 border-l-2 border-blue-500/40"
        >
          <p className="text-xl md:text-2xl font-medium text-slate-200 leading-relaxed italic">
            “{t.approach.quote}”
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Approach;
