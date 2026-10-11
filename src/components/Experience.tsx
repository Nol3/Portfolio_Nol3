import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { fadeUp, inView, staggerContainer } from '../motion';
import { useLang } from '../i18n/LanguageContext';

const Experience = () => {
  const { t } = useLang();
  const exp = t.experience;

  return (
    <section id="experience" className="py-24 bg-deep relative overflow-hidden">
      <div className="section-divider" />

      <div className="container mx-auto px-6 max-w-6xl relative">
        <SectionTitle section={exp.section} title={exp.title} />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="grid lg:grid-cols-[1.1fr_1fr] gap-8 items-start"
        >
          {/* Left — job card */}
          <motion.div
            variants={fadeUp}
            className="card-glow rounded-2xl p-8 relative overflow-hidden"
          >
            {/* Top gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500" />

            <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Briefcase size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg leading-tight">
                      {exp.role}
                    </h3>
                    <p className="text-blue-300 text-sm font-medium">{exp.company}</p>
                  </div>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Calendar size={12} /> {exp.dates}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                  <MapPin size={12} /> {exp.location}
                </p>
              </div>
            </div>

            <ul className="space-y-5">
              {exp.bullets.map((b) => (
                <li key={b.title} className="flex gap-3.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium mb-1">{b.title}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — metrics */}
          <div className="grid grid-cols-2 gap-4 lg:pt-4">
            {exp.metrics.map((m, i) => (
              <motion.div
                key={m.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card-glow rounded-2xl p-6 text-center flex flex-col items-center justify-center"
              >
                <span className="text-3xl md:text-4xl font-bold text-gradient mb-2 font-mono">
                  {m.value}
                </span>
                <span className="text-slate-400 text-xs md:text-sm">{m.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
