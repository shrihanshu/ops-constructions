"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// The signature element: a dashed centre line down the left edge that fills with
// work-zone orange as the reader travels down the page.
export function ChainageRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-0 left-8 top-24 z-40 hidden w-[3px] lg:block">
      <div className="centre-line absolute inset-0 opacity-70" />
      <motion.div className="absolute inset-0 origin-top bg-signal" style={{ scaleY }} />
    </div>
  );
}
