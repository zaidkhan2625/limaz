"use client";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

const TILT_DEG = 14;
const spring = { stiffness: 200, damping: 18 };

// Fades + slides children up when they scroll into view (once); `x` slides them in from the side instead
// (negative = from the left). `tilt` adds a 3D tilt that follows the mouse.
// All motion is skipped for users who prefer reduced motion.
export default function Reveal({ children, delay = 0, className, tilt = false, x }: { children: ReactNode; delay?: number; className?: string; tilt?: boolean; x?: number }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const canTilt = tilt && !reduce;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * TILT_DEG);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * TILT_DEG);
  };
  const onLeave = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : x ? { opacity: 0, x } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      style={canTilt ? { rotateX, rotateY, transformPerspective: 800 } : undefined}
      onMouseMove={canTilt ? onMove : undefined}
      onMouseLeave={canTilt ? onLeave : undefined}
      whileHover={canTilt ? { y: -8, scale: 1.02 } : undefined}
    >
      {children}
    </motion.div>
  );
}
