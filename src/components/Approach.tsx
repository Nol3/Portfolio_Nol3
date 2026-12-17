import { motion } from 'framer-motion';
import { Bug, Crosshair, FileText, FlaskConical } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { fadeUp, inView, staggerContainer } from '../motion';
import { useLang } from '../i18n/LanguageContext';

const STEP_ICONS = [Bug, Crosshair, FlaskConical, FileText];

const Approach = () => {
  const { t } = useLang();
  const total = String(t.approach.steps.length).padStart(2, '0');

  return (
    <section id="approach" className="py-24 bg-surface relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orbs */}
      <div
        className="absolute top-1/3 -right-32 w-[420px] h-[420px] bg-blue-600/[0.06] rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative">
        <SectionTitle
          section={t.approach.section}
          title={t.approach.title}
          subtitle={t.approach.subtitle}
        />

        {/* Steps */}
        <div className="relative">
          {/* Línea de proceso tras las tarjetas (solo escritorio) */}
          <div
            className="hidden lg:block absolute left-[10%] right-[10%] top-[46px] h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
            aria-hidden="true"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {t.approach.steps.map((step, i) => {
              const Icon = STEP_ICONS[i % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.n}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="group card-glow rounded-2xl p-6 relative overflow-hidden h-full"
                >
                  {/* Corner accent on hover */}
                  <div
                    className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-400/60 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Número gigante de fondo */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 -right-2 text-[96px] leading-none font-bold font-mono text-white/[0.035] group-hover:text-blue-400/[0.09] transition-colors duration-500"
                  >
                    {step.n}
                  </span>

                  <div className="relative flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 via-blue-500/10 to-cyan-500/10 border border-blue-400/25 flex items-center justify-center text-blue-300 group-hover:text-cyan-200 group-hover:border-cyan-300/40 transition-colors duration-300">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 group-hover:text-blue-200 transition-colors duration-300">
                      {step.n} / {total}
                    </span>
                  </div>

                  <h3 className="relative text-white font-semibold text-lg group-hover:text-blue-200 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 text-slate-400 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Quote */}
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="mt-14 relative"
        >
          <div className="relative rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.07] via-cyan-500/[0.04] to-transparent px-7 md:px-9 py-7 overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-5 text-[110px] leading-none font-serif text-blue-400/15"
            >
              “
            </span>
            <div className="relative flex items-stretch gap-5">
              <span
                className="hidden sm:block w-1 rounded-full bg-gradient-to-b from-blue-400 to-cyan-300 flex-shrink-0"
                aria-hidden="true"
              />
              <p className="text-xl md:text-2xl font-medium text-slate-100 leading-relaxed">
                “{t.approach.quote}”
              </p>
            </div>
          </div>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Approach;
