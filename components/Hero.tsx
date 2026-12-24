"use client";

import { withBase } from "@/lib/path";
import { motion } from "framer-motion";
import { InkstoneArt } from "./Inkstone";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(115deg, var(--bg) 42%, var(--bg-elev-2) 100%)",
      }}
    >
      {/* Architectural background character */}
      <span
        aria-hidden
        className="pointer-events-none absolute select-none font-cursive leading-none"
        style={{
          left: "44%",
          top: "16%",
          fontSize: "clamp(28rem, 50vw, 56rem)",
          color: "var(--watermark)",
          letterSpacing: "-0.06em",
        }}
      >
        硯
      </span>

      {/* Decorative left vertical chapter mark */}
      <div className="hidden lg:flex absolute left-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-20">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-han text-[12px] tracking-[0.6em]">壹・序章</span>
        <span className="rule-v h-32" />
      </div>

      {/* Decorative right rotating year */}
      <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-20">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-display italic text-[11px] tracking-[0.5em]">A.D. MMXXVI</span>
        <span className="rule-v h-32" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1640px] px-6 md:px-24 pt-20 md:pt-24 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center min-h-[100dvh]">
        {/* Left: typographic block */}
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(20px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="font-semi text-[var(--fg)] leading-[1.15] tracking-[0.06em] text-[clamp(2.6rem,7.5vw,7.6rem)] text-balance"
          >
            <span className="block">一方硯，</span>
            <span className="block italic font-display text-[var(--gold)] text-[clamp(1.5rem,3.2vw,2.8rem)] tracking-[0.22em] mt-4 mb-3 ml-1 font-normal">
              one stone, one millennium
            </span>
            <span className="block">承載千年文脈。</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="mt-12 max-w-[36ch] text-[var(--fg-muted)] font-han text-[17px] md:text-[19px] leading-[2.0] tracking-[0.18em] font-normal"
          >
            私人典藏 ・ 學術研究 ・ 數位傳承。<br />
            收藏不只是擁有，而是守護文明的痕跡。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-14 flex flex-wrap items-center gap-6"
          >
            <a href={withBase("/learn")} className="btn-primary">
              <span>從零認識硯</span>
              <ArrowGlyph />
            </a>
            <a href="#collection" className="group inline-flex items-center gap-3 text-[var(--fg-muted)] hover:text-[var(--fg)] transition">
              <span className="block h-px w-8 bg-current opacity-50 group-hover:w-14 transition-[width] duration-700" />
              <span className="font-han text-[16px]">探索館藏</span>
            </a>
          </motion.div>

        </div>

        {/* Right: cinematic inkstone plate */}
        <div className="lg:col-span-5 relative w-full max-w-[560px] mx-auto lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 1.06, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.4, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative aspect-[4/5] w-full"
          >
            {/* Frame */}
            <div className="absolute inset-0 border border-[var(--rule)] pointer-events-none z-20" />

            {/* Studio scene */}
            <StudioScene />

            {/* Inkstone */}
            <div className="absolute inset-x-0 bottom-[18%] flex justify-center z-10">
              <InkstoneArt
                hue="#4a5960"
                form="oval"
                marking="golden-star"
                inscription="歙州龍尾"
                className="w-[88%]"
              />
            </div>

            {/* Float caption */}
            <div className="absolute top-6 left-6 text-ink z-30">
              <p className="font-display italic text-[12px] tracking-[0.3em]">PLATE I</p>
              <p className="font-han text-[12px] tracking-[0.4em] mt-1">歙州・龍尾石</p>
            </div>
            <div className="absolute bottom-6 right-6 text-right text-paper z-30">
              <p className="font-han text-[12px] tracking-[0.4em]">北宋・元豐三年</p>
              <p className="font-display italic text-[11px] tracking-[0.25em] mt-1">N.S. · A.D. 1080</p>
            </div>

            {/* Corner ticks */}
            {[
              "top-2 left-2 border-t border-l",
              "top-2 right-2 border-t border-r",
              "bottom-2 left-2 border-b border-l",
              "bottom-2 right-2 border-b border-r",
            ].map((c) => (
              <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]/60 z-30`} />
            ))}
          </motion.div>

          {/* Side caption block */}
          <motion.aside
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="hidden lg:block absolute -left-10 top-10 vertical-rl font-han text-[11px] tracking-[0.5em] text-[var(--fg-faint)]"
          >
            千年硯韻・傳世珍藏
          </motion.aside>
        </div>
      </div>

    </section>
  );
}

/** 晨光書齋：青瓷色牆面、窗格光影、木案。 */
function StudioScene() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="hero-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EDF1EA" />
          <stop offset="1" stopColor="#B7C5BB" />
        </linearGradient>
        <linearGradient id="hero-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B89A72" />
          <stop offset="1" stopColor="#7C6040" />
        </linearGradient>
        <filter id="hero-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.35" numOctaves="3" seed="5" />
          <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.5 0" />
        </filter>
      </defs>
      <rect width="400" height="500" fill="url(#hero-wall)" />
      <g fill="#FFFEF6" opacity="0.7" filter="url(#hero-soft)" transform="translate(120 40) skewX(-20)">
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={c * 78} y={r * 62} width="68" height="52" />)
        )}
      </g>
      {/* 竹影 */}
      <g fill="#6F857A" opacity="0.35" filter="url(#hero-soft)">
        {[[300, 60, 20], [338, 92, 48], [286, 118, -12], [350, 150, 30], [310, 178, 62], [364, 206, 12]].map(([x, y, a]) => (
          <path key={`${x}`} d="M0 0 Q34 -11 78 0 Q34 11 0 0 Z" transform={`translate(${x} ${y}) rotate(${a + 90})`} />
        ))}
      </g>
      <rect y="352" width="400" height="148" fill="url(#hero-desk)" />
      <rect y="352" width="400" height="148" filter="url(#hero-grain)" opacity="0.45" />
      <rect y="352" width="400" height="3" fill="#DCC49D" />
    </svg>
  );
}

function ArrowGlyph() {
  return (
    <svg width="20" height="10" viewBox="0 0 28 10" fill="none">
      <path d="M0 5h26M22 1l4 4-4 4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
