"use client";

import { AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const threshold =
      typeof window !== "undefined" ? window.innerHeight * 0.8 : 800;
    const next = latest > threshold;
    setShow((prev) => (prev === next ? prev : next));
  });

  return (
    <AnimatePresence>
      {show && (
        <m.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="回到頁首"
          className="group fixed right-3 md:right-5 bottom-5 z-40 flex h-11 w-11 flex-col items-center justify-center gap-3 border border-[var(--rule-strong)] bg-[var(--bg)] min-[1840px]:right-10 min-[1840px]:bottom-8 min-[1840px]:h-auto min-[1840px]:w-auto min-[1840px]:border-0 min-[1840px]:bg-transparent text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
        >
          {/* vertical hairline */}
          <span className="hidden min-[1840px]:block w-px h-12 bg-[var(--rule-strong)] origin-bottom group-hover:scale-y-125 transition-transform duration-700" />
          {/* arrow up */}
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" aria-hidden>
            <path
              d="M7 19 L7 1 M1 7 L7 1 L13 7"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {/* vertical Han label */}
          <span className="hidden min-[1840px]:block vertical-rl font-han text-meta tracking-[0.5em] mt-1">
            回首
          </span>
        </m.button>
      )}
    </AnimatePresence>
  );
}
