import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CursorGlow from './components/CursorGlow';
import BackToTop from './components/BackToTop';
import Terminal from './components/Terminal';
import About from './components/About';
import Approach from './components/Approach';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Evidence from './components/Evidence';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CyberRail from './components/CyberRail';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-deep min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-medium"
      >
        Saltar al contenido
      </a>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 z-[100] transition-[width] duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
      {/* Noise grain overlay for depth */}
      <div
        className="fixed inset-0 pointer-events-none z-[60] opacity-[0.022]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      <CursorGlow />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Approach />
        <Experience />
        <Skills />
        <Terminal />
        <Evidence />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CyberRail />
    </div>
  );
}
export default App;