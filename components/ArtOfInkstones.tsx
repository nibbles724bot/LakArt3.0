"use client";

import { motion } from "framer-motion";
import { fourTreasures, timeline } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function ArtOfInkstones() {
  return (
    <section id="essay" className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <span className="hidden md:block absolute left-10 top-32 vertical-rl font-han text-[11px] tracking-[0.6em] text-[var(--fg-faint)]">
        肆・硯之為學
      </span>

      <div className="mx-auto max-w-[1480px]">
        <SectionHeader
          chapter="IV · The Essay"
          kicker="硯學"
          zh="一方頑石，何以成器？"
          en="How does a stone become a vessel for ink?"
        />

        {/* Opening prose */}
        <div className="mt-16 grid lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-7 max-w-[60ch]"
          >
            <p className="font-han text-[18px] leading-[2.0] tracking-[0.05em] text-[var(--fg)]">
              <span
                className="float-left mr-4 mt-2 font-cursive text-[var(--gold)] leading-[0.85]"
                style={{ fontSize: "8rem", textShadow: "0 1px 40px rgba(184,153,104,0.3)" }}
              >
                硯
              </span>
              ，文房四寶之首。匠者以三載相石、半載伐石、再以三十六道工序，方得一方
              堪用。石眼為神，肌理為骨，發墨為魂——三者俱足，然後墨氣從筆端走，紙
              上才生千古。
            </p>
            <p className="mt-6 font-han text-[15px] leading-[2.0] tracking-[0.04em] text-[var(--fg-muted)]">
              本卷以三章釋之：其一，敘四大名硯之源；其二，論工藝與石性之鑒；其三，
              述硯與文人精神之相成。
            </p>
          </motion.div>

          {/* Four Treasures column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="border border-[var(--rule)] p-8 relative"
            >
              <div className="absolute -top-3 left-6 px-3 bg-[var(--bg)] font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)]">
                文房四寶 · Four Treasures
              </div>
              <ul className="grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)] mt-2">
                {fourTreasures.map((t) => (
                  <li
                    key={t.zh}
                    className="bg-[var(--bg)] p-5 flex flex-col gap-2"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-cursive text-[36px] leading-none text-[var(--fg)]">{t.zh}</span>
                      <span className="font-display italic text-[11px] tracking-[0.25em] text-[var(--fg-faint)]">
                        {t.en}
                      </span>
                    </div>
                    <span className="font-han text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">
                      {t.note}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-han text-[12px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
                筆軟而墨乾，紙澀而硯潤——四物相須，缺一不成書。
              </p>
            </motion.div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-28 md:mt-36">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex items-baseline justify-between mb-10"
          >
            <h3 className="font-han text-[22px] tracking-[0.06em]">硯之千年・年表</h3>
            <span className="font-display italic text-[12px] tracking-[0.25em] text-[var(--fg-muted)]">
              A timeline · two thousand years
            </span>
          </motion.div>

          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-px bg-[var(--rule)] border-y border-[var(--rule)]">
            {timeline.map((t, i) => (
              <motion.div
                key={t.era}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, delay: i * 0.12 }}
                className="bg-[var(--bg)] p-7 flex flex-col gap-4 relative group"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-cursive text-[64px] leading-none text-[var(--gold)] group-hover:text-[var(--accent)] transition-colors duration-700">
                    {t.era}
                  </span>
                  <span className="font-display italic text-[12px] tracking-[0.3em] text-[var(--fg-faint)]">
                    {t.eraEn}
                  </span>
                </div>
                <span className="font-display italic text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">
                  {t.years}
                </span>
                <span className="block w-8 rule" />
                <h4 className="font-han text-[15px] tracking-[0.1em] text-[var(--fg)]">
                  {t.title}
                </h4>
                <p className="font-han text-[12px] leading-[1.9] tracking-[0.04em] text-[var(--fg-muted)]">
                  {t.body}
                </p>
                <span className="absolute top-4 right-4 font-display italic text-[10px] tracking-[0.3em] text-[var(--fg-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Three pillars */}
        <div className="mt-28 grid md:grid-cols-3 gap-px bg-[var(--rule)] border border-[var(--rule)]">
          {[
            {
              ch: "VS · Stone",
              zh: "辨石",
              body: "石之為硯，貴乎細潤。歙石以發墨稱，端石以蕉葉冰紋稱，洮河以青綠稱，澄泥以鱔黃溫潤稱。",
              hint: "Look for the figure: stone-eyes, brow-stripe, banana-leaf white, fish-brain frost.",
            },
            {
              ch: "VI · Craft",
              zh: "鑒工",
              body: "三載相石，半載伐石，三十六工序而成。藏鋒不露，方為宋意；華而易折，乃流俗。",
              hint: "Restraint is the Song. Ostentation is the dilution.",
            },
            {
              ch: "VII · Spirit",
              zh: "得意",
              body: "硯非器，乃案頭之友。墨氣自硯生，墨氣自筆走，墨氣自紙留——三者通而文心成。",
              hint: "An inkstone is not an object; it is the first reader of every brushstroke.",
            },
          ].map((p, i) => (
            <motion.div
              key={p.zh}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: i * 0.12 }}
              className="bg-[var(--bg)] p-10"
            >
              <p className="font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)]">{p.ch}</p>
              <h4 className="mt-4 font-cursive text-[42px] tracking-[0.08em]">{p.zh}</h4>
              <span className="block mt-5 w-8 rule" />
              <p className="mt-5 font-han text-[14px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
                {p.body}
              </p>
              <p className="mt-4 font-display italic text-[12px] leading-[1.9] tracking-[0.18em] text-[var(--fg-faint)]">
                {p.hint}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
