import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { prefersReducedMotion } from '../motion';

type TiltCardProps = React.ComponentProps<typeof motion.div> & {
  children?: React.ReactNode;
  /** Max rotation in degrees on each axis. */
  intensity?: number;
};

/**
 * Subtle 3D tilt that follows the pointer, plus a radial spotlight.
 * The spotlight reads the --mx/--my custom properties (see .spotlight in index.css).
 * Falls back to a static card when the user prefers reduced motion.
 */
export default function TiltCard({
  children,
  intensity = 5,
  className = '',
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const x = useSpring(rawX, { stiffness: 170, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 170, damping: 18, mass: 0.4 });
  const rotateY = useTransform(x, [0, 1], [-intensity, intensity]);
  const rotateX = useTransform(y, [0, 1], [intensity, -intensity]);
  const enabled = !prefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !enabled || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    rawX.set(px / rect.width);
    rawY.set(py / rect.height);
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);
  };

  const onPointerLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={enabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  );
}
