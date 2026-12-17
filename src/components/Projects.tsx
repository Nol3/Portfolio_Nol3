import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Rocket,
  Lock,
  AlertTriangle,
  FileText,
  Smartphone,
  Sparkles,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import TiltCard from './TiltCard';
import CountUp from './CountUp';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';
import { chipIn, fadeUp, inView, staggerFast } from '../motion';

interface Project {
  id: number;
  num: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  personal?: boolean;
  accentFrom: string;
  accentTo: string;
  borderColor: string;
}

const PROJECTS: Omit<Project, 'title' | 'description' | 'tags'>[] = [
  {
    id: 1,
    num: '01',
    image: '/projects/vuln_scanner.png',
    github: 'https://github.com/Nol3/Escaner-de-vulnerabilidades',
    personal: true,
    accentFrom: 'from-blue-500/15',
    accentTo: 'to-cyan-500/5',
    borderColor: 'border-blue-500/15',
  },
  {
    id: 2,
    num: '02',
    image: '/projects/limiter.png',
    github: 'https://github.com/Nol3/Internet_Limiter',
    accentFrom: 'from-cyan-500/15',
    accentTo: 'to-blue-500/5',
    borderColor: 'border-cyan-500/15',
  },
  {
    id: 3,
    num: '03',
    image: '/projects/trip_recommendator.png',
    github: 'https://github.com/Nol3/TripRecommendator',
    demo: 'https://trip-recommendator-two.vercel.app/',
    accentFrom: 'from-blue-500/15',
    accentTo: 'to-cyan-500/5',
    borderColor: 'border-blue-500/15',
  },
  {
    id: 4,
    num: '04',
    image: '/projects/pokeapi.png',
    github: 'https://github.com/Nol3/PokeApi_Globant',
    demo: 'https://poke-api-9egb.vercel.app/',
    accentFrom: 'from-cyan-500/15',
    accentTo: 'to-blue-500/5',
    borderColor: 'border-cyan-500/15',
  },
];

const F1_CASE = '/f1-steward/';
const TP_DEMO = 'https://transpoker-nol3.fly.dev';
const TP_CASE = '/transpoker/caso-estudio/';
const POKEFORGE_DEMO = 'https://poke-api-9egb.vercel.app/';
const POKEFORGE_REPO = 'https://github.com/Nol3/PokeApi_Globant';
const PISCINA_DEMO = '/piscina-ciberseguridad-42/';
const PISCINA_CASE = '/piscina-ciberseguridad-42/caso-estudio/';
const PISCINA_REPO = 'https://github.com/Nol3/piscina-ciberseguridad-42';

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
      className="mb-12"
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
      className="mb-12"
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
                <img
                  src="/projects/transpoker.png"
                  alt={p.mediaAlt}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover object-top"
                />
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

/** Carta TCG interactiva (tilt 3D + holo) para el spotlight de PokéForge. */
const CardShowcase = ({
  card,
  back,
  label,
  alt,
}: {
  card: string;
  back: string;
  label: string;
  alt: string;
}) => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = tiltRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = stage.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.dataset.tilting = 'true';
    el.style.setProperty('--px', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--py', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--rx', `${((px - 0.5) * 16).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((0.5 - py) * 14).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = tiltRef.current;
    if (!el) return;
    delete el.dataset.tilting;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--px', '50%');
    el.style.setProperty('--py', '50%');
  };

  return (
    <div
      ref={stageRef}
      className="pf-card-stage relative mx-auto w-full max-w-[430px]"
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div className="pf-stage-glow pointer-events-none absolute -inset-12 rounded-full blur-2xl" aria-hidden />
      <img
        src={back}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        width={805}
        height={1128}
        className="pf-card-back absolute right-[-3%] top-[5%] hidden w-[62%] sm:block"
      />
      <div ref={tiltRef} className="pf-card-tilt relative mx-auto w-[88%] sm:w-[72%]">
        <div className="pf-card-float relative">
          <img
            src={card}
            alt={alt}
            width={1050}
            height={1470}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[5%] shadow-[0_34px_70px_-22px_rgba(0,0,0,0.9)]"
          />
          <div className="pf-card-holo" aria-hidden />
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] font-mono text-slate-400">↳ {label}</p>
    </div>
  );
};

/** Spotlight de PokéForge: debajo de los proyectos ya publicados, sin alterarlos. */
const PokeforgeSpotlight = () => {
  const { t } = useLang();
  const p = t.projects.pokeforge;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className="mt-12"
      id="pokeforge"
    >
      <TiltCard
        intensity={1.1}
        className="spotlight relative rounded-3xl overflow-hidden border border-amber-400/25 bg-gradient-to-br from-amber-400/[0.07] via-fuchsia-500/[0.05] to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-300 via-rose-400 to-violet-500" />

        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-[11px] font-mono text-amber-200">
              <Sparkles size={12} />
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
              <p className="mt-2 text-amber-200/90 text-base md:text-lg font-medium leading-snug">{p.subtitle}</p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3.5">
                {p.decisions.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-amber-400/10 border border-amber-400/25 text-amber-200 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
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
                    className="px-2.5 py-1 bg-amber-400/[0.06] border border-amber-400/15 rounded text-[11px] text-amber-100/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <CardShowcase
                card="/projects/pokeforge-card.png"
                back="/projects/pokeforge-card-2.png"
                label={p.mediaLabel}
                alt={p.mediaAlt}
              />
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                  >
                    <Layers size={11} className="text-amber-300" />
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
            href={POKEFORGE_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-amber-500/25"
          >
            <ExternalLink size={15} />
            {p.demoLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
          <a
            href={POKEFORGE_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <Github size={15} />
            {p.repoLabel}
          </a>
          <a
            href="/pokeforge/caso-estudio/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-amber-400/25 bg-amber-400/[0.07] text-amber-100 hover:border-amber-300/50 hover:text-white text-sm font-medium transition-colors"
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
      className="mt-12"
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
                href={PISCINA_DEMO}
                className="group block rounded-2xl overflow-hidden border border-cyan-400/20 bg-[#070b14] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]"
                aria-label={`${p.title} — ${p.demoLabel}`}
              >
                <img
                  src="/projects/piscina-ciberseguridad-42.png"
                  alt={p.mediaAlt}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                />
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
            href={PISCINA_DEMO}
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
            href={PISCINA_CASE}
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

const SCANNER_CASE = '/escaner-de-vulnerabilidades/caso-estudio/';
const SCANNER_REPO = 'https://github.com/Nol3/Escaner-de-vulnerabilidades';

/** Spotlight del Escáner de Vulnerabilidades: ficha completa + caso de estudio. */
const ScannerSpotlight = () => {
  const { t } = useLang();
  const p = t.projects.scanner;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className="mt-12"
      id="escaner-de-vulnerabilidades"
    >
      <TiltCard
        intensity={1.1}
        className="spotlight relative rounded-3xl overflow-hidden border border-blue-400/25 bg-gradient-to-br from-blue-500/[0.08] via-cyan-500/[0.04] to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500" />

        <div className="p-7 md:p-9">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-[11px] font-mono text-blue-200">
              <ShieldCheck size={12} />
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

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{p.title}</h3>
              <p className="mt-2 text-cyan-200/90 text-base md:text-lg font-medium leading-snug">{p.subtitle}</p>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-3.5">
                {p.points.map((d, i) => (
                  <li key={d.title} className="flex gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-blue-500/10 border border-blue-400/25 text-blue-200 text-[10px] font-mono flex items-center justify-center flex-shrink-0">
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
                    className="px-2.5 py-1 bg-blue-500/[0.06] border border-blue-400/15 rounded text-[11px] text-blue-100/70 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <a
                href={SCANNER_CASE}
                className="group block rounded-2xl overflow-hidden border border-blue-400/20 bg-[#070b14] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]"
                aria-label={`${p.title} — ${p.caseLabel}`}
              >
                <img
                  src="/projects/vuln_scanner.png"
                  alt={p.mediaAlt}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                />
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
            href={SCANNER_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
          >
            <Github size={15} />
            {p.repoLabel}
          </a>
          <a
            href={SCANNER_CASE}
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-slate-950 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-500/25"
          >
            <FileText size={15} />
            {p.caseLabel}
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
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

const ProjectCard = ({ project, content, reversed }: { project: (typeof PROJECTS)[number]; content: { title: string; description: string; tags: string[] }; reversed: boolean }) => {
  const { ref, visible } = useScrollReveal(0.08);
  const { t } = useLang();
  const openRepo = () => {
    if (project.github) {
      window.open(project.github, '_blank', 'noopener,noreferrer');
    }
  };
  const stopClick = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} group relative`}
      style={{ transitionDelay: `${project.id * 80}ms` }}
    >
      <TiltCard
        intensity={3}
        className={`spotlight relative grid md:grid-cols-[1fr_1.15fr] rounded-2xl overflow-hidden border ${project.borderColor} bg-card hover:bg-card-hover transition-all duration-500 hover:border-opacity-40 ${project.github ? 'cursor-pointer' : ''}`}
        style={{ direction: reversed ? 'rtl' : 'ltr' }}
        role={project.github ? 'link' : undefined}
        tabIndex={project.github ? 0 : undefined}
        aria-label={project.github ? content.title : undefined}
        onClick={openRepo}
        onKeyDown={(e) => {
          if (project.github && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openRepo();
          }
        }}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ direction: 'ltr' }}>
          <img
            src={project.image}
            alt={content.title}
            loading="lazy"
            className="w-full h-52 md:h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />
          {/* Gradient overlays */}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${project.accentFrom} ${project.accentTo} mix-blend-screen pointer-events-none`}
          />
          <div
            className={`absolute inset-0 ${reversed ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-transparent to-card pointer-events-none`}
          />
          {/* Quick-action badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopClick}
                className="w-8 h-8 bg-[#050a18]/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopClick}
                className="w-8 h-8 bg-[#050a18]/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200"
                aria-label="Demo"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col justify-center" style={{ direction: 'ltr' }}>
          <p className="text-blue-400/60 font-mono text-xs mb-3 tracking-widest">{project.num}</p>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
            {content.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">{content.description}</p>

          {/* Tags */}
          <motion.div
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="flex flex-wrap gap-2 mb-6"
          >
            {content.tags.map((tag) => (
              <motion.span
                key={tag}
                variants={chipIn}
                className="px-2.5 py-1 bg-blue-600/[0.06] border border-blue-500/12 rounded text-xs text-blue-300/60 font-mono"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Links */}
          <div className="flex gap-4 items-center">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopClick}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors duration-200"
              >
                <Github size={14} />
                {t.projects.github}
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-400 text-xs font-mono uppercase tracking-wide">
                {t.projects.personal}
              </span>
            )}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopClick}
                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-200"
              >
                {t.projects.demo}
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-400 text-xs font-mono uppercase tracking-wide">
                {project.personal ? t.projects.personal : t.projects.systems}
              </span>
            )}
          </div>
        </div>
      </TiltCard>
    </div>
  );
};

const Projects = () => {
  const { ref: titleRef, visible: titleVisible } = useScrollReveal();
  const { ref: cursusRef, visible: cursusVisible } = useScrollReveal(0.05);
  const { t } = useLang();

  return (
    <section id="projects" className="py-24 bg-surface relative">
      <div className="section-divider" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <div
          ref={titleRef}
          className={`reveal ${titleVisible ? 'visible' : ''} mb-16`}
        >
          <p className="text-blue-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            {t.projects.section}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            {t.projects.title}
          </h2>
          <span className="title-accent" />
        </div>

        {/* Featured projects */}
        <Featured />
        <TransPokerFeatured />

        {/* Cards */}
        <div className="space-y-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              content={t.projects.items[i]}
              reversed={i % 2 === 1}
            />
          ))}
        </div>

        {/* Escáner de Vulnerabilidades — ficha y caso de estudio */}
        <ScannerSpotlight />

        {/* PokéForge — spotlight debajo de los proyectos ya publicados */}
        <PokeforgeSpotlight />

        {/* Piscina de Ciberseguridad 42 — monorepo + portal estático */}
        <PiscinaSpotlight />

        {/* GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/Nol3?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-300 hover:text-white rounded-lg text-sm font-medium transition-all duration-200"
          >
            <Github size={15} />
            {t.projects.allRepos}
          </a>
        </div>

        {/* 42 Cursus compact grid */}
        <div ref={cursusRef} className={`reveal ${cursusVisible ? 'visible' : ''} mt-20`}>
          <div className="flex items-center gap-4 mb-3">
            <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.2em] whitespace-nowrap">
              {t.projects.cursus.title}
            </p>
            <div className="flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
          </div>
          <p className="text-slate-400 text-sm mb-7 max-w-2xl">{t.projects.cursus.note}</p>

          <motion.div
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {t.projects.cursus.items.map((item) => (
              <motion.a
                key={item.title}
                variants={chipIn}
                href={item.repo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group card-glow rounded-xl p-5 flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white text-sm font-semibold font-mono group-hover:text-blue-300 transition-colors duration-200">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    size={13}
                    className="text-slate-400 group-hover:text-blue-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200"
                  />
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;