"use client";

import { motion } from "framer-motion";

export default function ChapterMark({
  numeral,
  roman,
  zh,
  en,
  side,
}: {
  numeral: string; // 壹 貳 參 肆 伍 陸 柒
  roman: string; // II III IV …
  zh: string; // 關於藏家
  en: string; // Of the Collector …
  side?: string; // optional vertical-rl decorative line in margin
}) {
  return (
    <section
      aria-hidden
      className="relative w-full"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev) 50%, var(--bg) 100%)",
      }}
    >
      {/* upper hairline */}
      <div className="mx-auto max-w-[1640px] px-6 md:px-10">
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, var(--rule-strong) 25%, var(--gold) 50%, var(--rule-strong) 75%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1640px] px-6 md:px-10 py-12 md:py-16 grid grid-cols-12 gap-6 items-center">
        {/* faded giant numeral as background architectural element */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 grid place-items-center font-cursive select-none"
          style={{
            fontSize: "clamp(14rem, 26vw, 28rem)",
            color: "rgba(184,153,104,0.04)",
            lineHeight: 1,
          }}
        >
          {numeral}
        </span>

        {/* Left: roman + numeral */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-3 flex md:flex-col items-baseline md:items-start gap-4 md:gap-3 relative z-10"
        >
          <span className="font-display italic text-[14px] tracking-[0.4em] text-[var(--gold)]">
            CHAPTER · {roman}
          </span>
          <span className="hidden md:block w-10 rule" />
          <span className="font-cursive text-[clamp(3rem,5vw,5rem)] leading-none text-[var(--fg)]"
                style={{ textShadow: "0 1px 30px rgba(184,153,104,0.18)" }}>
            {numeral}
          </span>
        </motion.div>

        {/* Center: title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-6 text-left md:text-center relative z-10"
        >
          <h2
            className="font-semi text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.2] tracking-[0.08em] text-[var(--fg)]"
            style={{ textShadow: "0 1px 30px rgba(184,153,104,0.18)" }}
          >
            {zh}
          </h2>
          <p className="mt-4 font-display italic text-[16px] md:text-[17px] tracking-[0.18em] text-[var(--fg-muted)]">
            {en}
          </p>
        </motion.div>

        {/* Right: ornament + serial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="col-span-12 md:col-span-3 flex md:justify-end items-center gap-4 relative z-10"
        >
          <Ornament />
          <span className="font-display italic text-[12px] tracking-[0.35em] text-[var(--fg-faint)]">
            {side ?? "MMXXVI"}
          </span>
        </motion.div>
      </div>

      {/* lower hairline */}
      <div className="mx-auto max-w-[1640px] px-6 md:px-10">
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, var(--rule-strong) 25%, var(--gold) 50%, var(--rule-strong) 75%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}

function Ornament() {
  return (
    <svg width="48" height="14" viewBox="0 0 48 14" fill="none" aria-hidden>
      <path
        d="M0 7 L16 7 M32 7 L48 7"
        stroke="var(--gold)"
        strokeWidth="0.6"
        opacity="0.55"
      />
      <circle cx="24" cy="7" r="2.4" fill="none" stroke="var(--gold)" strokeWidth="0.6" />
      <circle cx="24" cy="7" r="0.8" fill="var(--gold)" />
    </svg>
  );
}
