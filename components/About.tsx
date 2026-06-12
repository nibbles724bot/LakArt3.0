"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden">
      {/* Vertical chapter mark */}
      <span className="hidden md:block absolute left-10 top-32 vertical-rl font-han text-[12px] tracking-[0.6em] text-[var(--fg-faint)]">
        貳・其人
      </span>

      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
        {/* Left: portrait + label */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] w-full"
          >
            {/* Portrait placeholder — scholar's silhouette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #221a14 0%, #1a1410 50%, #0e0b08 100%)",
              }}
            />
            {/* Soft window-light */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 50% 70% at 70% 25%, rgba(245,239,228,0.18), transparent 60%)",
              }}
            />
            {/* Grain */}
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
              }}
            />
            {/* Silhouette of a scholar at desk */}
            <svg viewBox="0 0 400 500" className="absolute inset-0 w-full h-full" aria-hidden>
              <defs>
                <linearGradient id="silh" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(0,0,0,0.4)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.95)" />
                </linearGradient>
              </defs>
              {/* Desk */}
              <rect x="0" y="380" width="400" height="120" fill="url(#silh)" />
              <rect x="0" y="378" width="400" height="2" fill="rgba(184,153,104,0.22)" />
              {/* Scroll on desk */}
              <rect x="80" y="358" width="180" height="20" fill="rgba(245,239,228,0.06)" stroke="rgba(184,153,104,0.18)" strokeWidth="0.5" />
              {/* Inkstone on desk */}
              <ellipse cx="290" cy="368" rx="32" ry="6" fill="rgba(0,0,0,0.85)" />
              <ellipse cx="290" cy="365" rx="32" ry="10" fill="rgba(20,15,12,1)" />
              <ellipse cx="290" cy="362" rx="14" ry="4" fill="#000" />
              {/* Brush */}
              <line x1="130" y1="360" x2="220" y2="320" stroke="rgba(184,153,104,0.55)" strokeWidth="2" />
              <circle cx="130" cy="360" r="3" fill="#000" />
              {/* Figure */}
              <path
                d="M 140 380 Q 130 280 170 250 Q 200 235 230 250 Q 270 280 260 380 Z"
                fill="url(#silh)"
              />
              <circle cx="200" cy="220" r="32" fill="url(#silh)" />
              {/* Sleeve cascade */}
              <path d="M 145 320 Q 110 360 100 380 L 145 380 Z" fill="url(#silh)" />
              <path d="M 255 320 Q 290 360 300 380 L 255 380 Z" fill="url(#silh)" />
            </svg>

            {/* Frame */}
            <div className="absolute inset-0 border border-[var(--rule)] pointer-events-none" />
            {/* Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[var(--paper)]/70">
              <div>
                <p className="font-han text-[12px] tracking-[0.4em]">藏家・素心</p>
                <p className="font-display italic text-[11px] tracking-[0.25em] mt-0.5">
                  The Collector · in repose
                </p>
              </div>
              <span className="font-display italic text-[11px] tracking-[0.3em]">PL. II</span>
            </div>
          </motion.div>

          {/* Floating seal */}
          <motion.div
            initial={{ opacity: 0, rotate: -8 }}
            whileInView={{ opacity: 1, rotate: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="absolute -right-4 top-12 z-10"
          >
            <div className="seal text-[12px] w-14 h-14 rotate-3">
              <span className="grid grid-cols-2 gap-0.5 leading-tight text-[11px]">
                <span>素</span><span>心</span>
                <span>之</span><span>印</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right: prose + stats */}
        <div className="lg:col-span-7">
          <SectionHeader
            chapter="II · The Collector"
            kicker="關於收藏家"
            zh="三十載硯緣，一案以蔽之。"
            en="Thirty years upon a single desk."
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mt-14 max-w-[58ch] space-y-7 text-[var(--fg-muted)] font-han text-[17px] leading-[2.0] tracking-[0.05em]"
          >
            <figure className="border-l-2 border-[var(--gold)]/50 pl-6 my-2">
              <blockquote className="font-semi text-[25px] md:text-[30px] leading-[1.7] tracking-[0.08em] text-[var(--fg)]">
                藏者，所以記<br />文明之痕也。
              </blockquote>
              <figcaption className="mt-3 font-display italic text-[14px] tracking-[0.3em] text-[var(--fg-muted)]">
                —— the collector, on collecting
              </figcaption>
            </figure>

            <p>
              <span
                className="float-left mr-3 mt-1 font-cursive text-[var(--gold)] leading-[0.85]"
                style={{ fontSize: "5.5rem", textShadow: "0 1px 30px rgba(184,153,104,0.25)" }}
              >
                藏
              </span>
              三十年踏遍歙州、肇慶、洮河、絳州，伏案研習，夜不釋卷。所藏五百方，斷代
              而錄者過百，皆有來歷、有銘文、有研究——非為玩物，乃為文脈而藏。
            </p>
            <p>
              曾受邀於故宮博物院、Sotheby's 香港、出光美術館協助學術編目；著作《硯緣三
              十載》、論文〈論北宋歙硯石眼之分布規律〉並錄於兩岸三地多份學術期刊。今
              欲以數位之姿，使千年文脈不囿於書齋，得與天下同好共觀、共究、共傳。
            </p>
            <p className="font-display italic text-[16px] text-[var(--fg-faint)] leading-[1.9] tracking-[0.05em]">
              For three decades the collector has walked the four ancient quarries — Shezhou,
              Duanzhou, the Taohe river, and Jiangzhou's silt — assembling a corpus of five
              hundred inkstones with the patience of a scholar and the rigor of a curator.
              This site is the digital extension of that life's work.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12 }}
                className="bg-[var(--bg)] p-6 md:p-8 flex flex-col gap-2 group"
              >
                <span className="numeral font-display text-[var(--gold)] text-[clamp(2rem,3.6vw,3rem)] leading-none group-hover:text-[var(--accent)] transition-colors duration-700">
                  {s.figure}
                </span>
                <span className="font-han text-[14px] tracking-[0.4em] text-[var(--fg)]">
                  {s.label}
                </span>
                <span className="font-display italic text-[12px] tracking-[0.2em] text-[var(--fg-faint)]">
                  {s.labelEn}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mission line */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="mt-14 flex items-center gap-6"
          >
            <span className="block w-12 rule" />
            <p className="font-han text-[15px] tracking-[0.4em] text-[var(--fg-muted)]">
              使命 · 守護 · 傳承
            </p>
            <span className="block flex-1 rule" />
            <span className="font-display italic text-[12px] tracking-[0.25em] text-[var(--fg-faint)]">
              guard · preserve · transmit
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
