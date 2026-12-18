import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import Featured from './projects/Featured';
import TransPokerFeatured from './projects/TransPokerFeatured';
import ScannerSpotlight from './projects/ScannerSpotlight';
import TripSpotlight from './projects/TripSpotlight';
import PokeforgeSpotlight from './projects/PokeforgeSpotlight';
import PiscinaSpotlight from './projects/PiscinaSpotlight';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';
import { chipIn, staggerFast, inView } from '../motion';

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

        {/* Tarjetas de proyectos: un único ritmo vertical (48 px) entre todas */}
        <div className="space-y-12">
          <Featured />
          <TransPokerFeatured />
          {/* Escáner de Vulnerabilidades — ficha y caso de estudio */}
          <ScannerSpotlight />
          {/* TripRecommendator — rediseño con catálogo verificado y plan de día */}
          <TripSpotlight />
          {/* PokéForge — spotlight debajo de los proyectos ya publicados */}
          <PokeforgeSpotlight />
          {/* Piscina de Ciberseguridad 42 — monorepo + portal estático */}
          <PiscinaSpotlight />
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