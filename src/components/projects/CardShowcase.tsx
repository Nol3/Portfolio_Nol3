import { useRef, type PointerEvent as ReactPointerEvent } from 'react';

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

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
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
      <picture className="contents">
        <source srcSet={back.replace(/\.png$/, '.webp')} type="image/webp" />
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
      </picture>
      <div ref={tiltRef} className="pf-card-tilt relative mx-auto w-[88%] sm:w-[72%]">
        <div className="pf-card-float relative">
          <picture>
            <source srcSet={card.replace(/\.png$/, '.webp')} type="image/webp" />
            <img
              src={card}
              alt={alt}
              width={1050}
              height={1470}
              loading="lazy"
              decoding="async"
              className="w-full rounded-[5%] shadow-[0_34px_70px_-22px_rgba(0,0,0,0.9)]"
            />
          </picture>
          <div className="pf-card-holo" aria-hidden />
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] font-mono text-slate-400">↳ {label}</p>
    </div>
  );
};

export default CardShowcase;