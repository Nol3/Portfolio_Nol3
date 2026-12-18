import { motion } from 'framer-motion';
import { ShieldCheck, Layers, ExternalLink, Github, ArrowUpRight, FileText, Lock } from 'lucide-react';
import TiltCard from '../TiltCard';
import CountUp from '../CountUp';
import { useLang } from '../../i18n/LanguageContext';
import { fadeUp, inView } from '../../motion';
import { PISCINA_URL, PISCINA_CASE_URL, PISCINA_REPO } from '../../config/links';

/** Spotlight de la Piscina de Ciberseguridad 42: monorepo de 8 módulos y portal estático. */
const PiscinaSpotlight = () => {
  const { t } = useLang();
  const p = t.projects.piscina;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      id="piscina-ciberseguridad-42"
    >
      <TiltCard
        intensity={1.1}
        className="spotlight relative rounded-3xl overflow-hidden border border-cyan-400/25 bg-gradient-to-br from-cyan-500/[0.07] via-emerald-500/[0.04] to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-emerald-300 to-lime-300" />

        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-[11px] font-mono text-cyan-200">
              <ShieldCheck size={12} />
              {p.badge}
            </span>
            {p.status.map((s, i) => (
              <span
                key={s}
                className={`px-2.5 py-1 rounded-full border text-[11px] font-mono ${
                  i === p.status.length - 1
                    ? 'border-white/10 bg-white/[0.03] text-slate-300'
                    : 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-300'
                }`}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{p.title}</h3>
              <p className="mt-2 text-cyan-200/90 text-base md:text-lg font-medium leading-snug">{p.subtitle}</p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3.5">
                {p.points.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-cyan-400/10 border border-cyan-400/25 text-cyan-200 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      <span className="text-white font-medium">{d.title}.</span> {d.desc}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-cyan-400/[0.06] border border-cyan-400/15 rounded text-[11px] text-cyan-100/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <a
                href={PISCINA_URL}
                className="group block rounded-2xl overflow-hidden border border-cyan-400/20 bg-[#070b14] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]"
                aria-label={`${p.title} — ${p.demoLabel}`}
              >
                <picture>
                  <source srcSet="/projects/piscina-ciberseguridad-42.webp" type="image/webp" />
                  <img
                    src="/projects/piscina-ciberseguridad-42.png"
                    alt={p.mediaAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </picture>
              </a>
              <p className="mt-4 text-center text-[11px] font-mono text-slate-400">↳ {p.mediaLabel}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                  >
                    <Layers size={11} className="text-cyan-300" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/[0.06] border-y border-white/[0.06] bg-white/[0.015]">
          {p.bullets.map((b) => (
            <div key={b.label} className="px-5 md:px-6 py-5">
              <div className="text-2xl md:text-3xl font-bold text-gradient font-mono">
                <CountUp value={b.value} />
              </div>
              <div className="text-[11px] text-slate-400 leading-snug mt-1">{b.label}</div>
            </div>
          ))}
        </div>

        <div className="p-7 md:p-9 flex flex-wrap items-center gap-3">
          <a
            href={PISCINA_URL}
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25"
          >
            <ExternalLink size={15} />
            {p.demoLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href={PISCINA_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <Github size={15} />
            {p.repoLabel}
          </a>
          <a
            href={PISCINA_CASE_URL}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-100 hover:border-cyan-300/50 hover:text-white text-sm font-medium transition-colors"
          >
            <FileText size={15} />
            {p.caseLabel}
          </a>
          <p className="lg:ml-auto inline-flex items-start gap-2 text-[11px] font-mono text-slate-400 max-w-xs leading-relaxed">
            <Lock size={11} className="mt-0.5 flex-shrink-0" />
            {p.note}
          </p>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default PiscinaSpotlight;