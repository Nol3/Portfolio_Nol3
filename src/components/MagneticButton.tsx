import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { prefersReducedMotion } from '../motion';

type MagneticButtonProps = React.ComponentProps<typeof motion.button> & {
  /** How far the button drifts towards the pointer, in px. */
  strength?: number;
};

/**
 * Button that leans slightly towards the cursor while hovered.
 * Static when the user prefers reduced motion.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 7,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.35 });
  const enabled = !prefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || !enabled || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    x.set(((e.clientX - (rect.left + rect.width / 2)) / rect.width) * strength * 2);
    y.set(((e.clientY - (rect.top + rect.height / 2)) / rect.height) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x: springX, y: springY }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
