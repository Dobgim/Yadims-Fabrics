"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A gold thread along the top edge that lengthens as the visitor reads down
 * the page. Sprung, so it eases after the scroll rather than jittering with it.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500"
      aria-hidden
    />
  );
}
