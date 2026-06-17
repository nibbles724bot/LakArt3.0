"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  chapter,
  zh,
  en,
  kicker,
  align = "left",
}: {
  chapter?: string;
  zh: string;
  en: string;
  kicker?: string;
  align?: "left" | "center";
}) {
  const showRail = chapter || kicker;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={[
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
      ].join(" ")}
    >
      {showRail && (
        <div className="flex items-center gap-4">
          {chapter && (
            <span className="font-display italic text-[var(--gold)] text-[14px] tracking-[0.4em]">
              {chapter}
            </span>
          )}
          <span className="block h-px w-14 bg-[var(--rule-strong)]" />
          {kicker && (
            <span className="font-han text-[11px] tracking-[0.5em] text-[var(--fg-faint)]">
              {kicker}
            </span>
          )}
        </div>
      )}
      <h2 className="font-semi text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.2] tracking-[0.08em] text-[var(--fg)]"
          style={{ textShadow: "0 1px 30px rgba(184,153,104,0.18)" }}>
        {zh}
      </h2>
      <p className="font-display italic text-[var(--fg-muted)] text-[17px] md:text-[19px] tracking-[0.18em]">
        {en}
      </p>
    </motion.div>
  );
}
