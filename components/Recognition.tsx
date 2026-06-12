"use client";

import { motion } from "framer-motion";
import { recognitions } from "@/lib/data";
import SectionHeader from "./SectionHeader";

const institutions = [
  "故宮博物院",
  "Sotheby's HK",
  "Christie's Asia",
  "出光美術館",
  "中華硯文化研究會",
  "上海博物館",
  "保利・嘉德",
  "藝苑掇英",
];

export default function Recognition() {
  return (
    <section id="recognition" className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <span className="hidden md:block absolute right-10 top-32 vertical-rl font-han text-[11px] tracking-[0.6em] text-[var(--fg-faint)]">
        陸・學界與市場
      </span>

      <div className="mx-auto max-w-[1480px]">
        <SectionHeader
          chapter="VI · Recognition"
          kicker="學術．展覽．拍場"
          zh="史冊有名 · 海內共見"
          en="Recorded · in scholarship and on the floor"
        />

        {/* Marquee of institutions */}
        <div className="mt-16 overflow-hidden border-y border-[var(--rule)] py-6 mask-reveal">
          <div className="marquee-track flex gap-12 whitespace-nowrap text-[var(--fg-muted)]">
            {[...institutions, ...institutions].map((n, i) => (
              <span key={i} className="inline-flex items-center gap-12 font-han text-[14px] tracking-[0.4em]">
                <span>{n}</span>
                <span className="text-[var(--gold)] opacity-50">◇</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
          {recognitions.map((r, i) => (
            <motion.article
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.12 }}
              className="bg-[var(--bg)] p-8 md:p-10 group"
            >
              <div className="flex items-baseline justify-between text-[var(--fg-faint)]">
                <span className="font-display italic text-[12px] tracking-[0.35em]">
                  {r.type}
                </span>
                <span className="numeral font-display text-[var(--gold)] text-[28px] leading-none group-hover:text-[var(--accent)] transition">
                  {r.year}
                </span>
              </div>
              <span className="block mt-4 w-10 rule" />
              <h4 className="mt-5 font-han text-[18px] leading-[1.5] tracking-[0.05em] text-[var(--fg)]">
                {r.title}
              </h4>
              <p className="mt-3 font-han text-[13px] leading-[2.0] tracking-[0.04em] text-[var(--fg-muted)]">
                {r.body}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Quotation */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="mt-24 max-w-[60ch] mx-auto text-center"
        >
          <p className="font-display italic text-[var(--gold)] text-[44px] leading-none mb-4">「</p>
          <p className="font-semi text-[24px] md:text-[28px] leading-[1.9] tracking-[0.1em] text-[var(--fg)]">
            其藏無炫，其學有徵；<br />其器入庫，其識入冊。
          </p>
          <p className="mt-4 font-han text-[12px] tracking-[0.4em] text-[var(--fg-muted)]">
            ——香港學界，二〇二〇年
          </p>
          <p className="mt-6 font-display italic text-[12px] tracking-[0.3em] text-[var(--fg-muted)]">
            "Quiet in possession, rigorous in scholarship — the pieces enter the vault,
            the knowledge enters the record."
          </p>
        </motion.figure>
      </div>
    </section>
  );
}
