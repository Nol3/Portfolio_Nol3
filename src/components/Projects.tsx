import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, FlaskConical, Lock } from 'lucide-react';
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
  {
    id: 5,
    num: '05',
    image: '/projects/transcendence.png',
    github: 'https://github.com/Nol3/Transcendence',
    accentFrom: 'from-blue-500/15',
    accentTo: 'to-cyan-500/5',
    borderColor: 'border-blue-500/15',
  },
  {
    id: 6,
    num: '06',
    image: '/projects/inception.png',
    github: 'https://github.com/Nol3/Inception',
    accentFrom: 'from-cyan-500/15',
    accentTo: 'to-blue-500/5',
    borderColor: 'border-cyan-500/15',
  },
  {
    id: 7,
    num: '07',
    image: '/projects/ft_irc.png',
    github: 'https://github.com/Kendaluski/ft_irc',
    accentFrom: 'from-blue-500/15',
    accentTo: 'to-cyan-500/5',
    borderColor: 'border-blue-500/15',
  },
];

/** Featured block: the F1 LLM Lab, with the demo its own agent generated. */
const Featured = () => {
  const { t } = useLang();
  const f = t.projects.featured;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className="mb-10"
    >
      <TiltCard
        intensity={2.5}
        className="spotlight relative rounded-2xl overflow-hidden border border-blue-500/25 bg-gradient-to-br from-blue-500/[0.07] via-card to-card"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500" />

        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-0">
          {/* Media */}
          <div className="relative order-1 lg:order-2 min-h-[260px] overflow-hidden bg-[#070c19]">
            <video
              className="w-full h-full object-cover"
              src="/projects/f1_lab.mp4"
              poster="/projects/f1_lab_poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={f.mediaLabel}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
            <p className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-slate-400">
              ↳ {f.mediaLabel}
            </p>
          </div>

          {/* Copy */}
          <div className="order-2 lg:order-1 p-7 md:p-9 flex flex-col">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-[11px] font-mono text-blue-300 mb-4">
              <FlaskConical size={12} />
              {f.badge}
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{f.title}</h3>
            <p className="text-blue-300/80 text-sm font-medium mb-4">{f.subtitle}</p>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{f.description}</p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {f.bullets.map((b) => (
                <div
                  key={b.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3"
                >
                  <div className="text-xl font-bold text-gradient font-mono">
                    <CountUp value={b.value} />
                  </div>
                  <div className="text-[11px] text-slate-400 leading-snug mt-0.5">{b.label}</div>
                </div>
              ))}
            </div>

            {/* Stack */}
            <motion.div
              variants={staggerFast}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              className="flex flex-wrap gap-2 mb-5"
            >
              {f.stack.map((tech) => (
                <motion.span
                  key={tech}
                  variants={chipIn}
                  className="px-2.5 py-1 bg-blue-500/[0.06] border border-blue-500/15 rounded text-[11px] text-blue-300/70 font-mono"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            <p className="mt-auto inline-flex items-center gap-2 text-[11px] font-mono text-slate-500">
              <Lock size={11} />
              {f.note}
            </p>
          </div>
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
            className={`absolute inset-0 bg-gradient-to-${reversed ? 'l' : 'r'} from-transparent to-card pointer-events-none`}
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
                className="px-2.5 py-1 bg-blue-500/[0.06] border border-blue-500/12 rounded text-xs text-blue-300/60 font-mono"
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
                {t.projects.systems}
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

        {/* Featured project */}
        <Featured />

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
          <p className="text-slate-500 text-sm mb-7 max-w-2xl">{t.projects.cursus.note}</p>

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
                    className="text-slate-500 group-hover:text-blue-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200"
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
