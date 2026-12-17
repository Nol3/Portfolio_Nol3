import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Globe,
  GraduationCap,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';
import CountUp from './CountUp';

const TIMELINE_ICONS = [GraduationCap, Code2, ShieldCheck, Terminal, Network, Sparkles];

const About = () => {
  const { t } = useLang();
  const { ref: titleRef, visible: titleVisible } = useScrollReveal();
  const { ref: leftRef, visible: leftVisible } = useScrollReveal(0.1);
  const { ref: rightRef, visible: rightVisible } = useScrollReveal(0.1);
  const { ref: statsRef, visible: statsVisible } = useScrollReveal(0.15);

  return (
    <section id="about" className="py-24 bg-deep relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orbs */}
      <div
        className="absolute -top-24 -right-24 w-[460px] h-[460px] bg-blue-600/[0.06] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-32 w-[420px] h-[420px] bg-cyan-500/[0.05] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative">
        {/* Title */}
        <div
          ref={titleRef}
          className={`reveal ${titleVisible ? 'visible' : ''} mb-16`}
        >
          <p className="text-blue-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            {t.about.section}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">{t.about.title}</h2>
          <span className="title-accent" />
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-12 lg:gap-14 items-start">
          {/* Left — Bio */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVisible ? 'visible' : ''} space-y-6`}
            style={{ transitionDelay: '80ms' }}
          >
            <div className="relative card-glow rounded-2xl p-7 md:p-8 overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent opacity-80"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full bg-blue-500/[0.08] blur-3xl"
                aria-hidden="true"
              />
              <p className="relative text-slate-100 text-base md:text-lg leading-relaxed">
                {t.about.p1}
              </p>
              <p className="relative mt-5 text-slate-400 leading-relaxed">
                {t.about.p2}
              </p>
              <div className="relative mt-6">
                <a
                  href="https://profile.intra.42.fr/users/alcarden"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-blue-400/30 text-slate-300 hover:text-white rounded-lg text-sm transition-all duration-200"
                >
                  <Globe size={14} className="text-cyan-300" aria-hidden="true" />
                  {t.about.profile42}
                  <ArrowUpRight
                    size={14}
                    className="text-slate-400 group-hover:text-blue-300 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className={`reveal ${statsVisible ? 'visible' : ''} grid grid-cols-2 gap-3`}
              style={{ transitionDelay: '100ms' }}
            >
              {t.about.stats.map(({ value, label, link }, i) => {
                const accentBar = `absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                  i % 2 === 0 ? 'from-blue-400/70 via-blue-400/10' : 'from-cyan-400/70 via-cyan-400/10'
                } to-transparent`;
                const inner = (
                  <>
                    <span className={accentBar} aria-hidden="true" />
                    <div className="text-2xl md:text-3xl font-bold text-gradient mb-1 font-mono">
                      <CountUp value={value} />
                    </div>
                    <div className="text-slate-400 text-xs leading-snug">
                      {label}
                      {link ? ' ↗' : ''}
                    </div>
                  </>
                );
                const tile =
                  'group relative card-glow rounded-2xl p-5 text-center overflow-hidden transition-all duration-300 hover:-translate-y-1 block h-full';
                return link ? (
                  <a key={label} href={link} target="_blank" rel="noopener noreferrer" className={tile}>
                    {inner}
                  </a>
                ) : (
                  <div key={label} className={tile}>
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Stack chips */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.15em] whitespace-nowrap">
                  {t.about.stackLabel}
                </p>
                <span
                  className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-mono text-slate-400">
                  {t.about.stack.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {t.about.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-blue-600/[0.06] border border-blue-500/15 rounded-lg text-sm text-blue-200/85 font-mono hover:border-blue-400/35 hover:text-blue-100 hover:bg-blue-600/10 transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Timeline */}
          <div
            ref={rightRef}
            className={`reveal-right ${rightVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '160ms' }}
          >
            <div className="flex items-center gap-3 mb-7">
              <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.15em] whitespace-nowrap">
                {t.about.journey}
              </p>
              <span
                className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="relative">
              {/* Vertical track */}
              <div
                className="absolute left-[17px] top-4 bottom-4 w-px bg-gradient-to-b from-blue-500/50 via-cyan-500/30 to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-4">
                {t.about.timeline.map((item, i) => {
                  const Icon = TIMELINE_ICONS[i % TIMELINE_ICONS.length];
                  const isBlue = i % 2 === 0;
                  const isLast = i === t.about.timeline.length - 1;
                  const { year, title, desc } = item;
                  const link = 'link' in item ? item.link : undefined;
                  return (
                    <div key={year} className="relative pl-12">
                      {/* Node */}
                      <div
                        className={`absolute left-0 top-3 w-9 h-9 rounded-xl border flex items-center justify-center backdrop-blur-sm ${
                          isBlue
                            ? 'bg-blue-500/10 border-blue-400/30 text-blue-300'
                            : 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon size={16} />
                      </div>

                      <div
                        className={`group card-glow rounded-xl p-4 pl-5 transition-all duration-300 ${
                          isLast ? 'border-cyan-400/25 bg-cyan-400/[0.04]' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                          <span
                            className={`text-xs font-mono font-medium ${
                              isBlue ? 'text-blue-300' : 'text-cyan-300'
                            }`}
                          >
                            {year}
                          </span>
                          <span className="text-white text-sm font-semibold">{title}</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                        {link && (
                          <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-blue-400 hover:text-blue-300 transition-colors duration-200"
                          >
                            <ArrowUpRight size={12} aria-hidden="true" />
                            {t.about.viewCertificate}
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications — plegadas para no alargar el muro de texto */}
        <details className="group mt-14">
          <summary className="flex cursor-pointer list-none items-center gap-3 sm:gap-4 rounded-xl border border-white/[0.06] bg-white/[0.015] px-4 sm:px-5 py-4 transition-colors hover:border-white/12 hover:bg-white/[0.03] [&::-webkit-details-marker]:hidden">
            <span className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
              <BadgeCheck size={16} className="text-cyan-300" aria-hidden="true" />
            </span>
            <span className="min-w-0 text-slate-300 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] leading-snug">
              {t.about.certificationsTitle} ({t.about.certifications.length})
            </span>
            <span
              className="hidden sm:block flex-1 h-px bg-gradient-to-r from-white/8 to-transparent"
              aria-hidden="true"
            />
            <span
              className="ml-auto sm:ml-0 text-slate-400 text-xs font-mono transition-transform group-open:rotate-180"
              aria-hidden="true"
            >
              ▾
            </span>
          </summary>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {t.about.certifications.map((item) => {
              const { year, name, org } = item;
              const link = 'link' in item ? item.link : undefined;
              return (
                <div key={`${year}-${name}`} className="card-glow rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-medium text-cyan-400">{year}</span>
                    <div className="w-px h-3 bg-white/10" />
                    <span className="text-xs font-mono text-slate-400">{org}</span>
                  </div>
                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white text-sm font-semibold hover:text-blue-300 transition-colors duration-200 inline-flex items-center gap-1"
                    >
                      {name} ↗
                    </a>
                  ) : (
                    <p className="text-white text-sm font-semibold">{name}</p>
                  )}
                </div>
              );
            })}
          </div>
        </details>
      </div>
    </section>
  );
};

export default About;
