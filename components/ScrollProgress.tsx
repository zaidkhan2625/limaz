"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

// Thin gold bar at the very top that fills as the page scrolls.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  if (useReducedMotion()) return null;
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />;
}
