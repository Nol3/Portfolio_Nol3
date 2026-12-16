import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, MapPin, FileDown, Shield, Terminal, Server, Rocket } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';
import { useLang } from '../i18n/LanguageContext';
import { fadeUp, staggerContainer } from '../motion';
import Marquee from './Marquee';
import MagneticButton from './MagneticButton';

const fotoPerfil = '/photo.jpeg';

const Hero = () => {
  const { t, lang } = useLang();
  const role = useTypewriter(t.hero.roles);
  const CV_URL = lang === 'es' ? '/CV_Alejandro_Cardenas_ES.pdf' : '/CV_Alejandro_Cardenas_EN.pdf';

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const marqueeItems = [...t.skills.categories.flatMap((c) => c.skills), ...t.skills.extra];

  return (
    <>
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep"
    >
      {/* Grid dot background */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Ambient gradient orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 pt-28 pb-16 max-w-6xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-center"
        >
          {/* ── Left: Text ── */}
          <div className="space-y-6">
            {/* Availability badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-emerald-500/8 border border-emerald-500/20 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-emerald-400 text-xs font-medium tracking-wide">
                {t.hero.available}
              </span>
            </motion.div>

            {/* Name + positioning */}
            <motion.div variants={fadeUp}>
              <p className="text-slate-400 text-sm font-mono mb-2 tracking-wider">{t.hero.hello}</p>
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Alejandro
                <br />
                <span className="text-gradient">Cárdenas</span>
              </h1>
              <motion.p
                variants={fadeUp}
                className="mt-4 flex items-start gap-2 text-sm md:text-base text-slate-300 font-medium"
              >
                <Shield size={15} className="text-cyan-400 flex-shrink-0 mt-0.5 sm:mt-1" aria-hidden="true" />
                <span>{t.hero.positioning}</span>
              </motion.p>
            </motion.div>

            {/* Typewriter: "Construyo raw sockets en C..." */}
            <motion.div variants={fadeUp} className="h-7 flex items-center">
              <span className="text-lg md:text-xl text-slate-300 font-mono" aria-live="polite">
                <span className="text-slate-500">{t.hero.rolePrefix} </span>
                {role}
                <span className="inline-block w-[2px] h-5 bg-blue-400 ml-0.5 align-middle animate-cursor-blink" aria-hidden="true" />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={fadeUp}
              className="text-slate-400 leading-relaxed text-base md:text-lg max-w-xl"
            >
              {t.hero.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white rounded-lg font-medium text-sm transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-400/30"
              >
                {t.hero.viewProjects}
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/4 hover:bg-white/8 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white rounded-lg font-medium text-sm transition-all duration-200"
              >
                {t.hero.contact}
              </MagneticButton>
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 hover:border-cyan-400/40 text-cyan-300 hover:text-cyan-200 rounded-lg font-medium text-sm transition-all duration-200"
              >
                <FileDown size={15} />
                {t.hero.downloadCv}
              </a>
            </motion.div>

            {/* Flagship project hook */}
            <motion.div variants={fadeUp}>
              <a
                href="/demos/f1-steward/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full max-w-xl items-start gap-3.5 rounded-2xl border border-blue-500/30 bg-blue-500/[0.07] hover:border-blue-400/50 hover:bg-blue-500/[0.11] px-4 py-3.5 transition-all duration-200 shadow-lg shadow-blue-950/20"
              >
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-300 flex-shrink-0">
                  <Rocket size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-blue-300">
                    {t.hero.featured.eyebrow}
                  </span>
                  <span className="block text-base font-semibold text-white">
                    {t.hero.featured.name}
                  </span>
                  <span className="block text-[13px] text-slate-300 leading-snug mt-0.5">
                    {t.hero.featured.line}
                  </span>
                </span>
                <span className="ml-auto hidden sm:inline-flex items-center gap-1 self-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 whitespace-nowrap group-hover:border-cyan-400/40 group-hover:text-cyan-200 transition-colors duration-200">
                  {t.hero.featured.cta}
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </span>
              </a>
            </motion.div>

            {/* Social + location */}
            <motion.div variants={fadeUp} className="flex items-center gap-1 pt-1">
              <a
                href="https://github.com/Nol3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/alejandro-cardenas-parejo/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="mailto:alejandrocp.dev@gmail.com"
                className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 rounded-lg transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
              <div className="w-px h-5 bg-white/8 mx-2" />
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <MapPin size={12} />
                {t.hero.location}
              </span>
            </motion.div>
          </div>

          {/* ── Right: Photo ── */}
          <motion.div variants={fadeUp} className="flex flex-col items-center gap-6">
            {/* Profile photo with spinning gradient ring */}
            <div className="relative" style={{ width: 268, height: 268 }}>
              {/* Spinning conic gradient ring */}
              <div
                className="absolute inset-[-3px] rounded-full animate-spin-slow"
                style={{
                  background:
                    'conic-gradient(from 0deg, #3b82f6 0%, #22d3ee 35%, transparent 60%, transparent 75%, #3b82f6 100%)',
                }}
              />
              {/* Background gap between ring and photo */}
              <div className="absolute inset-[1px] rounded-full bg-deep" />
              {/* Photo */}
              <div className="absolute inset-[4px] rounded-full overflow-hidden">
                <img
                  src={fotoPerfil}
                  alt={t.hero.photoAlt}
                  width={260}
                  height={260}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Glow halo */}
              <div className="absolute inset-0 rounded-full shadow-[0_0_60px_rgba(59,130,246,0.15)] pointer-events-none" />

              {/* Floating role chips around photo */}
              <div className="absolute -top-2 -right-4 hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-card/90 backdrop-blur border border-blue-500/25 rounded-full text-[11px] font-mono text-blue-300 shadow-lg shadow-blue-500/10 animate-float">
                <Terminal size={12} className="text-blue-400" />
                low-level
              </div>
              <div className="absolute -bottom-2 -left-6 hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-card/90 backdrop-blur border border-cyan-500/25 rounded-full text-[11px] font-mono text-cyan-300 shadow-lg shadow-cyan-500/10 animate-float-delayed">
                <Server size={12} className="text-cyan-400" />
                production-ready
              </div>
            </div>

            {/* Tech badge pills */}
            <div className="flex flex-wrap gap-2 justify-center" style={{ maxWidth: 280 }}>
              {t.hero.techBadges.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-white/[0.04] border border-white/8 rounded-md text-xs text-slate-400 font-mono hover:border-blue-500/30 hover:text-slate-200 hover:bg-blue-500/5 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex justify-center mt-14"
        >
          <button
            onClick={() => scrollTo('about')}
            className="flex flex-col items-center gap-2 text-slate-400 transition-colors duration-300 group"
          >
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase group-hover:text-slate-300 transition-colors">
              {t.hero.scroll}
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-slate-600 to-transparent group-hover:from-slate-400 transition-colors" />
          </button>
        </motion.div>
      </div>
    </section>

      {/* Tech ticker */}
      <div className="relative bg-deep pb-16">
        <div className="container mx-auto px-6 max-w-6xl mb-5">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500 whitespace-nowrap">
              {t.about.stackLabel}
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
          </div>
        </div>
        <Marquee items={marqueeItems} />
      </div>
    </>
  );
};
export default Hero;