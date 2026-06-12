"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  chapter,
  zh,
  en,
  kicker,
  align = "left",
}: {
  chapter: string;
  zh: string;
  en: string;
  kicker?: string;
  align?: "left" | "center";
}) {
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
      <div className="flex items-center gap-4">
        <span className="font-display italic text-[var(--gold)] text-[12px] tracking-[0.4em]">{chapter}</span>
        <span className="block h-px w-14 bg-[var(--rule-strong)]" />
        {kicker && (
          <span className="font-han text-[10px] tracking-[0.5em] text-[var(--fg-faint)] uppercase">
            {kicker}
          </span>
        )}
      </div>
      <h2 className="font-cursive text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.15] tracking-[0.05em] text-[var(--fg)]"
          style={{ textShadow: "0 1px 30px rgba(184,153,104,0.12)" }}>
        {zh}
      </h2>
      <p className="font-display italic text-[var(--fg-muted)] text-[15px] md:text-[17px] tracking-[0.18em]">
        {en}
      </p>
    </motion.div>
  );
}
