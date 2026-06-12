"use client";

import { motion } from "framer-motion";
import { InkstoneArt } from "./Inkstone";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden grain"
      style={{
        background:
          "radial-gradient(ellipse 70% 80% at 70% 30%, rgba(184,153,104,0.10), transparent 60%), radial-gradient(ellipse 60% 70% at 20% 80%, rgba(139,44,32,0.08), transparent 65%), var(--bg)",
      }}
    >
      {/* Ambient ink-wash */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="vignette" cx="50%" cy="55%" r="75%">
              <stop offset="40%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
            </radialGradient>
            <filter id="hero-blur">
              <feGaussianBlur stdDeviation="60" />
            </filter>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#vignette)" />
          <ellipse cx="78%" cy="30%" rx="380" ry="220" fill="rgba(184,153,104,0.12)" filter="url(#hero-blur)" />
          <ellipse cx="18%" cy="78%" rx="320" ry="180" fill="rgba(139,44,32,0.10)" filter="url(#hero-blur)" />
        </svg>
      </div>

      {/* Decorative left vertical chapter mark */}
      <div className="hidden md:flex absolute left-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-10">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-han text-[11px] tracking-[0.6em]">壹・序章</span>
        <span className="rule-v h-32" />
      </div>

      {/* Decorative right rotating year */}
      <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-10">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-display italic text-[10px] tracking-[0.5em]">A.D. MMXXVI</span>
        <span className="rule-v h-32" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1480px] px-6 md:px-24 pt-40 md:pt-44 pb-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center min-h-[100svh]">
        {/* Left: typographic block */}
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="flex items-center gap-4 mb-10"
          >
            <span className="block w-10 rule" />
            <span className="font-han text-[11px] tracking-[0.6em] text-[var(--fg-muted)]">
              全球華人硯文化 · 數位博物館
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, filter: "blur(20px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="font-han font-light text-[var(--fg)] leading-[1.05] tracking-[0.04em] text-[clamp(2.6rem,6.6vw,6.4rem)]"
          >
            <span className="block">一方硯，</span>
            <span className="block italic font-display text-[var(--gold)] text-[clamp(1.6rem,3.4vw,3.2rem)] tracking-[0.18em] mt-3 mb-2 ml-1">
              one stone, one millennium ——
            </span>
            <span className="block">承載千年文脈。</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="mt-10 max-w-[36ch] text-[var(--fg-muted)] font-han text-[15px] md:text-[16px] leading-[2.0] tracking-[0.18em]"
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
            <a href="#collection" className="btn-primary">
              <span>探索館藏</span>
              <ArrowGlyph />
            </a>
            <a href="#essay" className="group inline-flex items-center gap-3 text-[var(--fg-muted)] hover:text-[var(--fg)] transition">
              <span className="block h-px w-8 bg-current opacity-50 group-hover:w-14 transition-[width] duration-700" />
              <span className="font-display italic text-[14px]">read the essay</span>
            </a>
          </motion.div>

          {/* Provenance line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-20 flex items-baseline gap-6 text-[var(--fg-faint)] text-[11px] tracking-[0.4em]"
          >
            <span className="font-display italic">No. 001 / 千</span>
            <span className="block h-px flex-1 max-w-[160px] bg-[var(--rule-strong)]" />
            <span className="font-han">墨痕為紀</span>
          </motion.div>
        </div>

        {/* Right: cinematic inkstone */}
        <div className="md:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.06, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.4, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative aspect-[4/5] w-full"
          >
            {/* Frame */}
            <div className="absolute inset-0 border border-[var(--rule)] pointer-events-none" />
            <div className="absolute -inset-px rounded-none pointer-events-none" style={{
              background: "linear-gradient(135deg, rgba(184,153,104,0.18), transparent 40%, rgba(139,44,32,0.10))",
              mixBlendMode: "screen",
            }} />

            {/* Studio backdrop */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute inset-0 animate-slow-pan"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(184,153,104,0.20), transparent 65%), linear-gradient(180deg, #1a1410 0%, #0e0b08 60%, #221a14 100%)",
                }}
              />
              {/* Light shaft */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[140%] h-[140%]"
                style={{
                  background: "conic-gradient(from 200deg at 60% 0%, rgba(245,239,228,0.10), transparent 30%, rgba(245,239,228,0.06) 60%, transparent 90%)",
                  mixBlendMode: "screen",
                  opacity: 0.7,
                }}
              />
              {/* Wisp */}
              <div className="absolute inset-x-0 bottom-0 h-1/2"
                style={{
                  background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.6))",
                }}
              />
            </div>

            {/* Inkstone */}
            <div className="absolute inset-x-0 bottom-[10%] flex justify-center">
              <InkstoneArt hue="#2a1f17" form="oval" className="w-[88%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]" />
            </div>

            {/* Float caption */}
            <div className="absolute top-6 left-6 text-[var(--paper)]/70">
              <p className="font-display italic text-[11px] tracking-[0.3em]">PLATE I</p>
              <p className="font-han text-[11px] tracking-[0.4em] mt-1">歙州・龍尾石</p>
            </div>
            <div className="absolute bottom-6 right-6 text-right text-[var(--paper)]/70">
              <p className="font-han text-[11px] tracking-[0.4em]">北宋・元豐三年</p>
              <p className="font-display italic text-[10px] tracking-[0.25em] mt-1">N.S. · A.D. 1080</p>
            </div>

            {/* Corner ticks */}
            {[
              "top-2 left-2 border-t border-l",
              "top-2 right-2 border-t border-r",
              "bottom-2 left-2 border-b border-l",
              "bottom-2 right-2 border-b border-r",
            ].map((c) => (
              <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]/60`} />
            ))}
          </motion.div>

          {/* Side caption block */}
          <motion.aside
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="hidden md:block absolute -left-10 top-10 vertical-rl font-han text-[10px] tracking-[0.5em] text-[var(--fg-faint)]"
          >
            千年硯韻・傳世珍藏
          </motion.aside>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[var(--fg-muted)] z-10"
      >
        <span className="font-display italic text-[11px] tracking-[0.4em]">scroll · 啟卷</span>
        <span className="block h-10 w-px bg-current opacity-60 animate-shimmer" />
      </motion.div>
    </section>
  );
}

function ArrowGlyph() {
  return (
    <svg width="20" height="10" viewBox="0 0 28 10" fill="none">
      <path d="M0 5h26M22 1l4 4-4 4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
