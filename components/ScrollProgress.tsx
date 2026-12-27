"use client";

import { useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Right-edge gold indicator */}
      <div
        aria-hidden
        className="hidden md:block motion-reduce:!hidden fixed right-2 top-0 bottom-0 z-40 pointer-events-none"
      >
        <div className="relative h-full w-[2px]">
          <span
            className="absolute inset-0"
            style={{ background: "rgba(184,153,104,0.10)" }}
          />
          <m.span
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
