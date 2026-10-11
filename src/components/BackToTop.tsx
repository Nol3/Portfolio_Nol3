import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Floating scroll-to-top button, appears once past the hero. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 flex items-center justify-center rounded-xl border border-blue-500/25 bg-[#0c1428]/90 backdrop-blur text-blue-300 transition-all duration-300 hover:border-blue-400/50 hover:text-white hover:shadow-lg hover:shadow-blue-500/20 ${
        show ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp size={17} />
    </button>
  );
}
