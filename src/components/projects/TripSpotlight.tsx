import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Layers, ExternalLink, FileText, Github, ArrowUpRight, Lock } from 'lucide-react';
import TiltCard from '../TiltCard';
import CountUp from '../CountUp';
import { useLang } from '../../i18n/LanguageContext';
import { fadeUp, inView } from '../../motion';

const TRIP_DEMO = 'https://trip-recommendator-two.vercel.app/';
const TRIP_REPO = 'https://github.com/Nol3/TripRecommendator';
const TRIP_CASE = '/trip-recommendator/caso-estudio/';

const TRIP_MEDIA = [
  { id: 'home', src: '/projects/trip_recommendator.webp', width: 1440, height: 1180 },
  { id: 'plan', src: '/projects/trip_recommendator_plan.webp', width: 1440, height: 760 },
] as const;

/** Spotlight de TripRecommendator: rediseño con catálogo verificado, dos capturas y plan de día. */
const TripSpotlight = () => {
  const { t } = useLang();
  const p = t.projects.trip;
  const [view, setView] = useState<(typeof TRIP_MEDIA)[number]['id']>('home');
  const media = TRIP_MEDIA.find((m) => m.id === view) ?? TRIP_MEDIA[0];
  const label = view === 'home' ? p.mediaLabelHome : p.mediaLabelPlan;
  const alt = view === 'home' ? p.mediaAltHome : p.mediaAltPlan;
  const tabLabel = (id: (typeof TRIP_MEDIA)[number]['id']) =>
    id === 'home' ? p.tabHome : p.tabPlan;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      id="trip-recommendator"
    >
      <TiltCard
        intensity={1.1}
        className="spotlight relative rounded-3xl overflow-hidden border border-violet-400/25 bg-gradient-to-br from-violet-500/[0.08] via-fuchsia-500/[0.04] to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300" />

        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 text-[11px] font-mono text-violet-200">
              <MapPin size={12} />
              {p.badge}
            </span>
            {p.status.map((s, i) => (
              <span
                key={s}
                className={`px-2.5 py-1 rounded-full border text-[11px] font-mono ${
                  i === p.status.length - 1
                    ? 'border-white/10 bg-white/[0.03] text-slate-300'
                    : 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300'
                }`}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-start">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{p.title}</h3>
              <p className="mt-2 text-violet-200/90 text-base md:text-lg font-medium leading-snug">{p.subtitle}</p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3.5">
                {p.points.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-violet-500/10 border border-violet-400/25 text-violet-200 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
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
                    className="px-2.5 py-1 bg-violet-500/[0.06] border border-violet-400/15 rounded text-[11px] text-violet-100/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              {/* Capturas conmutables: portada / plan de día */}
              <div className="rounded-2xl overflow-hidden border border-violet-400/20 bg-[#070b14] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]">
                <a
                  href={TRIP_DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  aria-label={`${p.title} — ${p.demoLabel}`}
                >
                  <img
                    key={media.id}
                    src={media.src}
                    alt={alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto group-hover:scale-[1.01] transition-transform duration-500"
                  />
                </a>
                <div
                  role="tablist"
                  aria-label={p.mediaTabsLabel}
                  className="flex gap-1.5 border-t border-white/[0.06] bg-white/[0.015] px-3 py-2"
                >
                  {TRIP_MEDIA.map((m) => {
                    const selected = view === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setView(m.id)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                          selected
                            ? 'border-violet-400/35 bg-violet-500/[0.12] text-violet-100'
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        {tabLabel(m.id)}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] font-mono text-slate-400">↳ {label}</p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                  >
                    <Layers size={11} className="text-violet-300" />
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
            href={TRIP_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-violet-400 hover:bg-violet-300 text-slate-950 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-violet-500/25"
          >
            <ExternalLink size={15} />
            {p.demoLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href={TRIP_CASE}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <FileText size={15} />
            {p.caseLabel}
          </a>
          <a
            href={TRIP_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <Github size={15} />
            {p.repoLabel}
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

export default TripSpotlight;