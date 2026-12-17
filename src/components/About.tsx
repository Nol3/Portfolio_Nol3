import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';
import CountUp from './CountUp';

interface TimelineItem {
  year: string;
  title: string;
  desc: string;
  side: 'blue' | 'cyan';
  link?: string;
}

const SIDES: TimelineItem['side'][] = ['blue', 'cyan', 'blue', 'cyan', 'blue'];

const About = () => {
  const { t } = useLang();
  const { ref: titleRef, visible: titleVisible } = useScrollReveal();
  const { ref: leftRef, visible: leftVisible } = useScrollReveal(0.1);
  const { ref: rightRef, visible: rightVisible } = useScrollReveal(0.1);
  const { ref: statsRef, visible: statsVisible } = useScrollReveal(0.15);

  return (
    <section id="about" className="py-24 bg-deep relative">
      <div className="section-divider" />

      <div className="container mx-auto px-6 max-w-6xl">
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
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left — Bio */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVisible ? 'visible' : ''} space-y-5`}
            style={{ transitionDelay: '80ms' }}
          >
            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-slate-400 leading-relaxed">
              {t.about.p2}
            </p>

            {/* 42 link */}
            <div className="pt-2">
              <a
                href="https://profile.intra.42.fr/users/alcarden"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-400 hover:text-white rounded-lg text-sm transition-all duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {t.about.profile42}
              </a>
            </div>

            {/* Stack chips */}
            <div className="pt-4">
              <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.15em] mb-3">
                {t.about.stackLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.about.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-blue-600/[0.06] border border-blue-500/15 rounded-md text-sm text-blue-300/75 font-mono hover:border-blue-400/30 hover:text-blue-200 hover:bg-blue-600/10 transition-all duration-200 cursor-default"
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
            <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.15em] mb-7">
              {t.about.journey}
            </p>

            <div className="relative">
              {/* Vertical track */}
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/40 via-cyan-500/25 to-transparent" />

              <div className="space-y-5">
                {t.about.timeline.map((item, i) => {
                  const side = SIDES[i % SIDES.length];
                  const { year, title, desc } = item;
                  const link = 'link' in item ? item.link : undefined;
                  return (
                  <div key={year} className="relative pl-9">
                    {/* Node */}
                    <div
                      className={`absolute left-0 top-2 w-[22px] h-[22px] rounded-full bg-deep border-2 flex items-center justify-center ${
                        side === 'blue' ? 'border-blue-500' : 'border-cyan-500'
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          side === 'blue' ? 'bg-blue-400' : 'bg-cyan-400'
                        }`}
                      />
                    </div>

                    <div className="group card-glow rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span
                          className={`text-xs font-mono font-medium ${
                            side === 'blue' ? 'text-blue-400' : 'text-cyan-400'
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
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 17L17 7" />
                            <path d="M8 7h9v9" />
                          </svg>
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

        {/* Stats bar */}
        <div
          ref={statsRef}
          className={`reveal ${statsVisible ? 'visible' : ''} mt-20`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden">
            {t.about.stats.map(({ value, label, link }) => (
              <div
                key={label}
                className="bg-[#050a18] hover:bg-white/[0.02] p-6 md:p-8 text-center transition-all duration-300 hover:-translate-y-0.5"
              >
                {link ? (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="block">
                    <div className="text-3xl md:text-4xl font-bold text-gradient mb-1.5">
                      <CountUp value={value} />
                    </div>
                    <div className="text-slate-400 text-sm group-hover:text-slate-400 transition-colors duration-200">{label} ↗</div>
                  </a>
                ) : (
                  <>
                    <div className="text-3xl md:text-4xl font-bold text-gradient mb-1.5">
                      <CountUp value={value} />
                    </div>
                    <div className="text-slate-400 text-sm">{label}</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications — plegadas para no alargar el muro de texto */}
        <details className="group mt-20">
          <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
            <span className="text-slate-400 text-xs font-mono uppercase tracking-[0.2em] whitespace-nowrap">
              {t.about.certificationsTitle} ({t.about.certifications.length})
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
            <span className="text-slate-400 text-xs font-mono transition-transform group-open:rotate-180" aria-hidden="true">
              ▾
            </span>
          </summary>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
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