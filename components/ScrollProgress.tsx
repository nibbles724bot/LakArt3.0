"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <>
      {/* Right-edge gold indicator */}
      <div
        aria-hidden
        className="hidden md:block fixed right-2 top-0 bottom-0 z-40 pointer-events-none"
      >
        <div className="relative h-full w-[2px]">
          <span
            className="absolute inset-0"
            style={{ background: "rgba(184,153,104,0.10)" }}
          />
          <motion.span
            className="absolute inset-x-0 top-0 origin-top"
            style={{
              scaleY,
              background:
                "linear-gradient(to bottom, var(--gold), var(--cinnabar))",
              boxShadow: "0 0 12px rgba(184,153,104,0.35)",
              height: "100%",
            }}
          />
        </div>
      </div>
    </>
  );
}
