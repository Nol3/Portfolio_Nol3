import { motion } from 'framer-motion';
import { ExternalLink, Github, BadgeCheck, Globe, Rocket, ShieldCheck } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { fadeUp, inView, staggerContainer } from '../motion';
import { useLang } from '../i18n/LanguageContext';

const ICONS = [Rocket, ShieldCheck, Github, BadgeCheck, Globe];

const Evidence = () => {
  const { t } = useLang();
  const ev = t.evidence;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="evidence" className="py-24 bg-surface relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orb */}
      <div className="absolute bottom-0 -left-32 w-[420px] h-[420px] bg-cyan-500/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative">
        <SectionTitle
          section={ev.section}
          title={ev.title}
          subtitle={ev.subtitle}
        />

        {/* Evidence cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {ev.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.a
                key={item.label}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`group card-glow rounded-2xl p-6 flex flex-col h-full ${
                  i < 3 ? 'lg:col-span-2' : i === 4 ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-3'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.15em] text-slate-400">
                    {item.label}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-base mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">
                  {item.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-mono text-blue-400 group-hover:text-blue-300 transition-colors duration-200">
                  {item.linkLabel}
                  <ExternalLink
                    size={12}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                  />
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="mt-14 relative rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-500/[0.07] via-cyan-500/[0.05] to-transparent p-8 md:p-10 overflow-hidden"
        >
          {/* Scanline shimmer */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-blue-400/10 to-transparent animate-shimmer" />
          </div>

          <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {ev.ctaTitle}
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl">
                {ev.ctaText}
              </p>
            </div>
            <button
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-600 text-white rounded-xl font-medium text-sm transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-400/35 flex-shrink-0"
            >
              {ev.ctaButton}
              <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Evidence;