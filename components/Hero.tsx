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
      {/* Architectural background character */}
      <span
        aria-hidden
        className="pointer-events-none absolute select-none font-cursive leading-none"
        style={{
          left: "44%",
          top: "16%",
          fontSize: "clamp(28rem, 50vw, 56rem)",
          color: "rgba(184,153,104,0.035)",
          letterSpacing: "-0.06em",
        }}
      >
        硯
      </span>

      {/* Ambient ink-wash */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="vignette" cx="50%" cy="55%" r="75%">
              <stop offset="40%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.62)" />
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
      <div className="hidden md:flex absolute left-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-20">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-han text-[11px] tracking-[0.6em]">壹・序章</span>
        <span className="rule-v h-32" />
      </div>

      {/* Decorative right rotating year */}
      <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-6 text-[var(--fg-faint)] z-20">
        <span className="rule-v h-32" />
        <span className="vertical-rl font-display italic text-[10px] tracking-[0.5em]">A.D. MMXXVI</span>
        <span className="rule-v h-32" />
      </div>

      {/* Edition strip — top of section, just under nav */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute top-24 md:top-28 inset-x-0 z-10"
      >
        <div className="mx-auto max-w-[1480px] px-6 md:px-24 flex items-center justify-between text-[var(--fg-faint)]">
          <span className="flex items-center gap-3 font-display italic text-[10px] tracking-[0.4em]">
            <span className="block w-6 h-px bg-current opacity-60" />
            EDITIO PRIMA
          </span>
          <span className="hidden md:block font-han text-[10px] tracking-[0.6em]">
            首卷・序章
          </span>
          <span className="font-display italic text-[10px] tracking-[0.4em]">
            No. 001 / 千
          </span>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1480px] px-6 md:px-24 pt-44 md:pt-48 pb-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center min-h-[100svh]">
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
              樂觀堂・LAK ARTS
            </span>
            <span className="block w-6 rule opacity-50" />
            <span className="font-han text-[11px] tracking-[0.5em] text-[var(--fg-faint)]">
              全球華人硯文化．數位博物館
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, filter: "blur(20px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="font-cursive text-[var(--fg)] leading-[1.05] tracking-[0.05em] text-[clamp(3.4rem,8.5vw,8.8rem)]"
            style={{ textShadow: "0 1px 60px rgba(184,153,104,0.22), 0 0 80px rgba(0,0,0,0.55)" }}
          >
            <span className="block">一方硯，</span>
            <span className="block italic font-display text-[var(--gold)] text-[clamp(1.5rem,3.2vw,2.8rem)] tracking-[0.22em] mt-4 mb-3 ml-1 font-normal">
              one stone, one millennium ——
            </span>
            <span className="block">承載千年文脈。</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.0 }}
            className="mt-12 max-w-[36ch] text-[var(--fg-muted)] font-han text-[15px] md:text-[17px] leading-[2.0] tracking-[0.18em] font-normal"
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

          {/* Typographic edition mark */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-20 max-w-[520px] grid grid-cols-3 items-center gap-px bg-[var(--rule)] border border-[var(--rule)]"
          >
            {[
              { k: "EDITIO", v: "首版・限量" },
              { k: "FOLIO", v: "硯記・卷一" },
              { k: "ANNO", v: "丙午孟夏" },
            ].map((c) => (
              <div key={c.k} className="bg-[var(--bg)] py-3 px-4 flex flex-col gap-1">
                <span className="font-display italic text-[10px] tracking-[0.35em] text-[var(--gold)]">
                  {c.k}
                </span>
                <span className="font-han text-[12px] tracking-[0.25em] text-[var(--fg-muted)]">
                  {c.v}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: cinematic inkstone plate */}
        <div className="md:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.06, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.4, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative aspect-[4/5] w-full"
          >
            {/* Frame */}
            <div className="absolute inset-0 border border-[var(--rule)] pointer-events-none z-20" />
            <div className="absolute -inset-px pointer-events-none z-20" style={{
              background: "linear-gradient(135deg, rgba(184,153,104,0.18), transparent 40%, rgba(139,44,32,0.10))",
              mixBlendMode: "screen",
            }} />

            {/* Studio scene */}
            <StudioScene />

            {/* Inkstone */}
            <div className="absolute inset-x-0 bottom-[18%] flex justify-center z-10">
              <InkstoneArt
                hue="#2a1f17"
                form="oval"
                className="w-[88%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Float caption */}
            <div className="absolute top-6 left-6 text-[var(--paper)]/85 z-30">
              <p className="font-display italic text-[11px] tracking-[0.3em]">PLATE I</p>
              <p className="font-han text-[11px] tracking-[0.4em] mt-1">歙州・龍尾石</p>
            </div>
            <div className="absolute bottom-6 right-6 text-right text-[var(--paper)]/85 z-30">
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
              <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]/60 z-30`} />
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

function StudioScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Backdrop room */}
      <div
        className="absolute inset-0 animate-slow-pan"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(184,153,104,0.22), transparent 65%), linear-gradient(180deg, #1a1410 0%, #0e0b08 55%, #221a14 100%)",
        }}
      />

      {/* Window light shaft */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="shaft" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="rgba(245,239,228,0.18)" />
            <stop offset="60%" stopColor="rgba(245,239,228,0.06)" />
            <stop offset="100%" stopColor="rgba(245,239,228,0)" />
          </linearGradient>
          <linearGradient id="shaft2" x1="0%" y1="0%" x2="40%" y2="100%">
            <stop offset="0%" stopColor="rgba(245,239,228,0.12)" />
            <stop offset="100%" stopColor="rgba(245,239,228,0)" />
          </linearGradient>
          <filter id="shaft-blur">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <polygon
          points="40,0 75,0 92,68 56,72"
          fill="url(#shaft)"
          filter="url(#shaft-blur)"
          style={{ mixBlendMode: "screen" } as any}
          transform="scale(8 8)"
        />
        <polygon
          points="20,0 30,0 60,40 50,46"
          fill="url(#shaft2)"
          filter="url(#shaft-blur)"
          style={{ mixBlendMode: "screen" } as any}
          transform="scale(8 8)"
          opacity="0.8"
        />
      </svg>

      {/* Dust particles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 24 }).map((_, i) => {
          const x = ((i * 73) % 100);
          const y = ((i * 137) % 80) + 5;
          const r = 0.6 + ((i * 11) % 5) * 0.18;
          return (
            <circle
              key={i}
              cx={`${x}%`}
              cy={`${y}%`}
              r={r}
              fill="rgba(245,239,228,0.55)"
              opacity={0.25 + ((i * 17) % 50) / 100}
            >
              <animate
                attributeName="cy"
                values={`${y}%;${y - 5}%;${y}%`}
                dur={`${8 + (i % 5) * 2}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.15;0.55;0.15"
                dur={`${6 + (i % 4) * 2}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}
      </svg>

      {/* Wooden desk surface */}
      <div className="absolute inset-x-0 bottom-0 h-[36%]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(58,40,28,0) 0%, rgba(58,40,28,0.55) 16%, rgba(34,20,12,0.95) 100%)",
          }}
        />
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <filter id="wood-grain">
              <feTurbulence type="turbulence" baseFrequency="0.012 0.6" numOctaves="2" seed="5" />
              <feColorMatrix values="0 0 0 0 0.18  0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0.45 0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#wood-grain)" opacity="0.55" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(184,153,104,0.45) 30%, rgba(184,153,104,0.6) 50%, rgba(184,153,104,0.45) 70%, transparent)",
            filter: "blur(0.4px)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              "radial-gradient(ellipse 40% 100% at 50% 0%, rgba(245,239,228,0.05), transparent 70%)",
          }}
        />
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.7))" }}
      />

      {/* Scroll on desk (left) */}
      <svg className="absolute left-[6%] bottom-[12%] w-[28%] opacity-60" viewBox="0 0 200 60" aria-hidden>
        <rect x="0" y="22" width="200" height="14" rx="2" fill="rgba(245,239,228,0.85)" />
        <rect x="0" y="22" width="200" height="2" fill="rgba(184,153,104,0.55)" />
        <rect x="0" y="34" width="200" height="2" fill="rgba(184,153,104,0.55)" />
        <ellipse cx="0" cy="29" rx="6" ry="9" fill="rgba(60,40,25,0.9)" />
        <ellipse cx="200" cy="29" rx="6" ry="9" fill="rgba(60,40,25,0.9)" />
        <path d="M 30 28 L 50 28 M 60 28 L 75 28 M 85 28 L 110 28 M 120 28 L 140 28"
          stroke="rgba(0,0,0,0.4)" strokeWidth="0.6" />
      </svg>

      {/* Brush leaning right */}
      <svg className="absolute right-[8%] bottom-[10%] w-[22%] opacity-65" viewBox="0 0 160 80" aria-hidden>
        <line x1="20" y1="68" x2="140" y2="14" stroke="#8b6c3f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="22" cy="68" rx="5" ry="9" fill="#1a1410" transform="rotate(-25 22 68)" />
        <line x1="14" y1="74" x2="30" y2="62" stroke="rgba(0,0,0,0.7)" strokeWidth="1.4" />
        <circle cx="142" cy="12" r="3" fill="#b89968" />
      </svg>

      {/* Tea cup back-left */}
      <svg className="absolute left-[16%] bottom-[26%] w-[8%] opacity-50" viewBox="0 0 60 60" aria-hidden>
        <ellipse cx="30" cy="30" rx="22" ry="6" fill="rgba(0,0,0,0.7)" />
        <path d="M 8 28 Q 8 50 30 50 Q 52 50 52 28 Z" fill="rgba(36,24,16,1)" />
        <ellipse cx="30" cy="28" rx="22" ry="6" fill="rgba(245,239,228,0.08)" />
        <ellipse cx="30" cy="28" rx="14" ry="3" fill="rgba(0,0,0,0.85)" />
      </svg>
    </div>
  );
}

function ArrowGlyph() {
  return (
    <svg width="20" height="10" viewBox="0 0 28 10" fill="none">
      <path d="M0 5h26M22 1l4 4-4 4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
