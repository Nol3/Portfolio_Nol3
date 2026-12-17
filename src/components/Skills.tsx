import {
  BrainCircuit,
  Container,
  Cpu,
  MonitorSmartphone,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';

const CATEGORY_ICONS: LucideIcon[] = [
  ShieldCheck,
  Server,
  BrainCircuit,
  MonitorSmartphone,
  Container,
  Cpu,
];

const accentMap = {
  blue: {
    bar: 'from-blue-500 to-blue-400',
    iconTile: 'bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-400/25 text-blue-300',
    chip: 'bg-blue-600/[0.08] border-blue-500/20 text-blue-100/90 hover:border-blue-400/40 hover:text-white hover:bg-blue-500/15',
  },
  cyan: {
    bar: 'from-cyan-500 to-cyan-400',
    iconTile: 'bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border-cyan-400/25 text-cyan-300',
    chip: 'bg-cyan-500/[0.08] border-cyan-500/20 text-cyan-100/90 hover:border-cyan-400/40 hover:text-white hover:bg-cyan-500/15',
  },
} as const;

const SkillCard = ({
  name,
  accent,
  skills,
  delay,
  icon: Icon,
}: {
  name: string;
  accent: keyof typeof accentMap;
  skills: string[];
  delay: number;
  icon: LucideIcon;
}) => {
  const { ref, visible } = useScrollReveal(0.1);
  const a = accentMap[accent];

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} h-full`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="group card-glow rounded-2xl overflow-hidden h-full transition-transform duration-300 hover:-translate-y-1">
        {/* Top accent bar */}
        <div className={`h-[2px] w-full bg-gradient-to-r ${a.bar}`} />

        <div className="p-6">
          {/* Category header */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${a.iconTile}`}
              >
                <Icon size={18} aria-hidden="true" />
              </span>
              <h3 className="text-white font-semibold text-base leading-tight">{name}</h3>
            </div>
            <span className="font-mono text-xs text-slate-200 bg-white/[0.04] border border-white/12 rounded-md px-2 py-0.5 flex-shrink-0">
              {skills.length}
            </span>
          </div>

          {/* Skill chips */}
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className={`px-2.5 py-1 border rounded-lg text-[13px] font-mono transition-all duration-200 cursor-default ${a.chip}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const { ref: titleRef, visible: titleVisible } = useScrollReveal();
  const { ref: extraRef, visible: extraVisible } = useScrollReveal(0.1);
  const { t } = useLang();

  return (
    <section id="skills" className="py-24 bg-surface relative overflow-hidden">
      <div className="section-divider" />

      {/* Ambient orb */}
      <div
        className="absolute -bottom-24 -right-24 w-[420px] h-[420px] bg-cyan-500/[0.05] rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative">
        {/* Title */}
        <div
          ref={titleRef}
          className={`reveal ${titleVisible ? 'visible' : ''} mb-16`}
        >
          <p className="text-blue-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            {t.skills.section}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            {t.skills.title}
          </h2>
          <p className="mt-4 text-slate-400 text-sm font-mono">{t.skills.note}</p>
          <span className="title-accent" />
        </div>

        {/* Main categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.skills.categories.map((cat, i) => (
            <SkillCard
              key={cat.name}
              name={cat.name}
              accent={i % 2 === 1 ? 'cyan' : 'blue'}
              skills={cat.skills}
              delay={i * 90}
              icon={CATEGORY_ICONS[i % CATEGORY_ICONS.length]}
            />
          ))}
        </div>

        {/* Extra skills */}
        <div
          ref={extraRef}
          className={`reveal ${extraVisible ? 'visible' : ''} mt-12`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6 md:p-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/5 border border-cyan-400/25 flex items-center justify-center text-cyan-300 flex-shrink-0">
                <Workflow size={16} aria-hidden="true" />
              </span>
              <p className="text-slate-300 text-xs font-mono uppercase tracking-[0.2em] whitespace-nowrap">
                {t.skills.extraLabel}
              </p>
              <span
                className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent"
                aria-hidden="true"
              />
              <span className="text-xs font-mono text-slate-200 bg-white/[0.04] border border-white/12 rounded-md px-2 py-0.5">
                {t.skills.extra.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {t.skills.extra.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-white/[0.03] border border-white/8 rounded-full text-sm text-slate-300 hover:border-blue-500/30 hover:text-white hover:bg-blue-600/[0.06] transition-all duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
