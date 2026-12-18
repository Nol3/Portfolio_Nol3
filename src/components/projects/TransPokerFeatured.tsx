import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Smartphone, Lock } from 'lucide-react';
import TiltCard from '../TiltCard';
import CountUp from '../CountUp';
import { useLang } from '../../i18n/LanguageContext';
import { fadeUp, inView } from '../../motion';

const TP_DEMO = 'https://transpoker-nol3.fly.dev';
const TP_CASE = '/transpoker/caso-estudio/';

/** Featured #2: TransPoker — live real-time multiplayer web app (PWA). */
const TransPokerFeatured = () => {
  const { t } = useLang();
  const p = t.projects.transpoker;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      id="transpoker"
    >
      <TiltCard
        intensity={1.2}
        className="spotlight relative rounded-3xl overflow-hidden border border-cyan-500/25 bg-gradient-to-br from-cyan-500/[0.07] via-card to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400" />

        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-600/10 border border-cyan-500/25 text-[11px] font-mono text-cyan-300">
              <Smartphone size={12} />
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

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-start">
            {/* Left: narrative */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {p.title}
              </h3>
              <p className="mt-2 text-cyan-300/90 text-base md:text-lg font-medium leading-snug">
                {p.subtitle}
              </p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3.5">
                {p.decisions.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-cyan-600/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      <span className="text-white font-medium">{d.title}.</span> {d.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: screenshot + stack + games */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#070c19]">
                <picture>
                  <source srcSet="/projects/transpoker.webp" type="image/webp" />
                  <img
                    src="/projects/transpoker.png"
                    alt={p.mediaAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/10] object-cover object-top"
                  />
                </picture>
                <p className="px-4 py-3 text-[11px] font-mono text-slate-400 border-t border-white/[0.06] bg-white/[0.015]">
                  ↳ {p.mediaLabel}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-cyan-600/[0.06] border border-cyan-500/15 rounded text-[11px] text-cyan-200/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-2">
                  {p.gamesTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.games.map((g) => (
                    <span
                      key={g.name}
                      className="inline-flex items-baseline gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1"
                    >
                      <span className="text-xs font-semibold text-white">{g.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{g.tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPIs */}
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

        {/* CTA */}
        <div className="p-7 md:p-9 flex flex-wrap items-center gap-3">
          <a
            href={TP_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25"
          >
            <ExternalLink size={15} />
            {p.demoLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href={TP_CASE}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan-500/25 bg-cyan-500/[0.07] text-cyan-200 hover:border-cyan-400/40 hover:text-white text-sm font-medium transition-colors"
          >
            {p.caseLabel}
            <ArrowUpRight size={14} />
          </a>
          <p className="lg:ml-auto inline-flex items-start gap-2 text-[11px] font-mono text-slate-400 max-w-sm leading-relaxed">
            <Lock size={11} className="mt-0.5 flex-shrink-0" />
            {p.note}
          </p>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default TransPokerFeatured;