import { motion } from 'framer-motion';
import {
  Activity,
  BadgeCheck,
  Briefcase,
  Calendar,
  ClipboardCheck,
  ClipboardList,
  Headset,
  MapPin,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { fadeUp, inView, staggerContainer } from '../motion';
import { useLang } from '../i18n/LanguageContext';

const BULLET_ICONS = [Activity, ShieldCheck, ClipboardList];
const METRIC_ICONS = [TrendingDown, Headset, ClipboardCheck, BadgeCheck];

const Experience = () => {
  const { t } = useLang();
  const exp = t.experience;

  return (
    <section id="experience" className="py-24 bg-deep relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orb */}
      <div
        className="absolute top-1/4 -left-28 w-[420px] h-[420px] bg-blue-600/[0.05] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative">
        <SectionTitle section={exp.section} title={exp.title} />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="grid lg:grid-cols-[1.12fr_1fr] gap-8 items-stretch"
        >
          {/* Left — job card con borde degradado */}
          <motion.div
            variants={fadeUp}
            className="rounded-2xl bg-gradient-to-br from-blue-500/45 via-cyan-400/20 to-white/[0.05] p-px shadow-[0_24px_60px_-30px_rgba(59,130,246,0.35)]"
          >
            <div className="relative h-full rounded-[15px] bg-[#0c1428] p-7 md:p-8 overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -right-16 w-60 h-60 rounded-full bg-blue-500/[0.09] blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/25 to-cyan-400/10 border border-blue-400/30 flex items-center justify-center text-cyan-200 flex-shrink-0">
                    <Briefcase size={21} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-cyan-300 text-[11px] font-mono uppercase tracking-[0.2em]">
                      {exp.company}
                    </p>
                    <h3 className="text-white font-semibold text-lg leading-snug mt-0.5">
                      {exp.role}
                    </h3>
                  </div>
                </div>
                <div className="flex md:flex-col flex-wrap gap-2 md:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-slate-300">
                    <Calendar size={12} aria-hidden="true" /> {exp.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-slate-300">
                    <MapPin size={12} aria-hidden="true" /> {exp.location}
                  </span>
                </div>
              </div>

              <div
                className="relative mt-6 h-px bg-gradient-to-r from-white/12 via-white/[0.05] to-transparent"
                aria-hidden="true"
              />

              <ul className="relative mt-6 space-y-5">
                {exp.bullets.map((b, i) => {
                  const Icon = BULLET_ICONS[i % BULLET_ICONS.length];
                  return (
                    <li key={b.title} className="group flex gap-4">
                      <span className="mt-0.5 w-9 h-9 flex-shrink-0 rounded-lg bg-cyan-400/[0.07] border border-cyan-400/20 flex items-center justify-center text-cyan-300 group-hover:border-cyan-300/45 group-hover:bg-cyan-400/[0.12] transition-colors duration-200">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-white text-sm font-semibold mb-1">{b.title}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Right — metrics */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {exp.metrics.map((m, i) => {
              const Icon = METRIC_ICONS[i % METRIC_ICONS.length];
              return (
                <motion.div
                  key={m.label}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group card-glow rounded-2xl p-5 md:p-6 text-center flex flex-col items-center justify-center relative overflow-hidden h-full"
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                      i % 2 === 0
                        ? 'from-blue-400/70 via-blue-400/10'
                        : 'from-cyan-400/70 via-cyan-400/10'
                    } to-transparent`}
                    aria-hidden="true"
                  />
                  <span className="mb-3 w-10 h-10 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-center text-blue-300 group-hover:text-cyan-200 group-hover:border-cyan-400/30 transition-colors duration-200">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-3xl md:text-4xl font-bold text-gradient mb-1.5 font-mono">
                    {m.value}
                  </span>
                  <span className="text-slate-400 text-xs md:text-sm leading-snug">
                    {m.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
