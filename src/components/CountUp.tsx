import { useEffect, useMemo, useRef, useState } from 'react';
import { prefersReducedMotion } from '../motion';

/**
 * Counts a number up when it scrolls into view, preserving any prefix/suffix
 * ("40+" -> 0..40 with a trailing +, "-20%" -> 0..-20 with a trailing %).
 *
 * Own IntersectionObserver plus memoised parsing: recomputing the parse on
 * every render would restart the animation effect endlessly.
 */
export default function CountUp({
  value,
  duration = 1500,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { target, prefix, suffix, decimals, parsed } = useMemo(() => {
    const m = value.match(/-?\d+(?:\.\d+)?/);
    if (!m || m.index === undefined) {
      return { target: 0, prefix: value, suffix: '', decimals: 0, parsed: false };
    }
    const num = m[0];
    return {
      target: Number(num),
      prefix: value.slice(0, m.index),
      suffix: value.slice(m.index + num.length),
      decimals: num.includes('.') ? num.split('.')[1].length : 0,
      parsed: true,
    };
  }, [value]);

  const reduced = prefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(reduced ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed]);

  useEffect(() => {
    if (!inView || reduced || !parsed) return;
    let raf = 0;
    const final = target;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setShown(final * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Safety net: rAF is starved in background/headless tabs, so make sure the
    // final value always lands instead of leaving the number stuck at zero.
    const safety = window.setTimeout(() => setShown(final), duration + 400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, [inView, reduced, parsed, target, duration]);

  // 1581 -> "1.581" in Spanish, "1,581" in English; 74.3 -> "74,3" / "74.3".
  const formatted = useMemo(() => {
    try {
      const locale = document.documentElement.lang === 'en' ? 'en-US' : 'es-ES';
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(shown);
    } catch {
      return shown.toFixed(decimals);
    }
  }, [shown, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
