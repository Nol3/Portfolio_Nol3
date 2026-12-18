import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Rocket,
  Lock,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import TiltCard from '../TiltCard';
import CountUp from '../CountUp';
import { useLang } from '../../i18n/LanguageContext';
import { fadeUp, inView } from '../../motion';

const F1_CASE = '/f1-steward/';

const LEGEND_DOT: Record<string, string> = {
  blue: 'bg-blue-400',
  amber: 'bg-amber-400',
  green: 'bg-emerald-400',
  red: 'bg-rose-400',
};

/** Featured block: F1 Steward, the flagship project (public repo + live workbench demo). */
const Featured = () => {
  const { t } = useLang();
  const f = t.projects.featured;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      id="f1-steward"
    >
      <TiltCard
        intensity={1.4}
        className="spotlight relative rounded-3xl overflow-hidden border border-blue-500/25 bg-gradient-to-br from-blue-500/[0.08] via-card to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500" />

        {/* Header + copy + media */}
        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/25 text-[11px] font-mono text-blue-300">
              <Rocket size={12} />
              {f.badge}
            </span>
            {f.status.map((s, i) => (
              <span
                key={s}
                className={`px-2.5 py-1 rounded-full border text-[11px] font-mono ${
                  i === 1
                    ? 'border-white/10 bg-white/[0.03] text-slate-300'
                    : 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-300'
                }`}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-start">
            {/* Left: narrative */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2 text-cyan-300/90 text-base md:text-lg font-medium leading-snug">
                {f.subtitle}
              </p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{f.description}</p>

              {/* Key decisions */}
              <ul className="mt-6 space-y-3.5">
                {f.decisions.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-blue-600/10 border border-blue-500/20 text-blue-300 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      <span className="text-white font-medium">{d.title}.</span> {d.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: media + stack + colour code */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#070c19]">
                <video
                  className="w-full aspect-video object-cover"
                  src="/projects/f1_lab.mp4"
                  poster="/projects/f1_lab_poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={f.mediaLabel}
                />
                <p className="px-4 py-3 text-[11px] font-mono text-slate-400 border-t border-white/[0.06] bg-white/[0.015]">
                  ↳ {f.mediaLabel}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {f.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-blue-600/[0.06] border border-blue-500/15 rounded text-[11px] text-blue-300/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-2">
                  {f.legendTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {f.legend.map((l) => (
                    <span key={l.label} className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                      <span className={`w-2 h-2 rounded-full ${LEGEND_DOT[l.color] ?? 'bg-slate-400'}`} />
                      {l.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/[0.06] border-y border-white/[0.06] bg-white/[0.015]">
          {f.bullets.map((b) => (
            <div key={b.label} className="px-5 md:px-6 py-5">
              <div className="text-2xl md:text-3xl font-bold text-gradient font-mono">
                <CountUp value={b.value} />
              </div>
              <div className="text-[11px] text-slate-400 leading-snug mt-1">{b.label}</div>
            </div>
          ))}
        </div>

        {/* Modules */}
        <div className="p-7 md:p-9 pb-0">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {f.pillars.map((p) => (
              <div key={p.n} className="relative rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-blue-400/70 font-mono text-xs">{p.n}</span>
                  <h4 className="text-white text-sm font-semibold">{p.name}</h4>
                </div>
                <p className="text-[11px] font-mono text-cyan-300/80 mb-2">{p.tag}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honest limits */}
        <div className="p-7 md:p-9 pt-5">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-4 py-3 flex gap-3">
            <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-100/80 leading-relaxed">
              <span className="text-amber-200 font-semibold">{f.limitsTitle}: </span>
              {f.limits}
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="p-7 md:p-9 pt-0 flex flex-wrap items-center gap-3">
          <a
            href={f.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-all duration-200 shadow-lg shadow-blue-500/25"
          >
            <ExternalLink size={15} />
            {f.demoLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href={f.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <Github size={15} />
            {f.repoLabel}
          </a>
          <a
            href={F1_CASE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 hover:border-cyan-400/40 text-cyan-300 hover:text-cyan-200 rounded-lg font-medium text-sm transition-all duration-200"
          >
            <FileText size={15} />
            {f.caseLabel}
          </a>
          <p className="lg:ml-auto inline-flex items-start gap-2 text-[11px] font-mono text-slate-400 max-w-xs leading-relaxed">
            <Lock size={11} className="mt-0.5 flex-shrink-0" />
            {f.note}
          </p>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default Featured;