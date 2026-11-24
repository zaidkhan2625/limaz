"use client";
import { motion, useReducedMotion } from "framer-motion";

// Next re-mounts a template on every navigation, so each page fades/slides in.
// (Framer clears the transform once y reaches 0, so fixed-position lightboxes inside pages are unaffected.)
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
