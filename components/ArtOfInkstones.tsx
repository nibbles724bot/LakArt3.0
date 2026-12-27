"use client";

import { withBase } from "@/lib/path";
import { motion } from "framer-motion";
import { fourTreasures, timeline } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function ArtOfInkstones() {
  return (
    <section id="essay" className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden">
      <span className="hidden min-[1840px]:block absolute left-10 top-32 vertical-rl font-han text-[14px] tracking-[0.6em] text-[var(--fg-faint)]">
        肆・硯之為學
      </span>

      <div className="mx-auto max-w-[1640px]">
        <SectionHeader
          zh="一方頑石，何以成器？"
          en="How does a stone become a vessel for ink?"
        />

        {/* Opening prose */}
        <div className="mt-16 grid lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 max-w-[60ch]"
          >
            <p className="font-han text-[21px] leading-[2.0] tracking-[0.05em] text-[var(--fg)]">
              <span
                className="float-left mr-4 mt-2 font-cursive text-[var(--gold)] leading-[0.85]"
                style={{ fontSize: "clamp(5.5rem, 12vw, 8rem)" }}
              >
                硯
              </span>
              ，是磨墨用的石頭。古人沒有瓶裝墨水，要把墨條加水在硯上慢慢磨，磨出來的墨汁才能寫字。筆會禿、墨會盡、紙會用完，只有硯留得下來。
            </p>
            <p className="mt-6 font-han text-[17px] leading-[2.0] tracking-[0.04em] text-[var(--fg-muted)]">
              好硯要同時做到兩件矛盾的事：夠利，才磨得動墨；夠細，才不傷筆。蘇軾用八個字說完：「澀不留筆，滑不拒墨。」
            </p>
            <a href={withBase("/learn")} className="btn-primary mt-10">從零開始認識硯</a>
          </motion.div>

          {/* Four Treasures column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-[var(--rule)] p-4 pt-8 md:p-8 relative"
            >
              <div className="absolute -top-3 left-6 px-3 bg-[var(--bg)] font-han text-[16px] text-[var(--gold)]">
                文房四寶
              </div>
              <ul className="grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)] mt-2">
                {fourTreasures.map((t) => (
                  <li
                    key={t.zh}
                    className="bg-[var(--bg)] p-4 md:p-5 flex flex-col gap-2"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-cursive text-[40px] leading-none text-[var(--fg)]">{t.zh}</span>
                      <span className="font-display italic text-[15px] tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
                        {t.en}
                      </span>
                    </div>
                    <span className="font-han text-[14px] tracking-[0.1em] text-[var(--fg-muted)]">
                      {t.note}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-han text-[14px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
                四樣東西少一樣就寫不成字。其中只有硯不會被用完，所以最常被收藏、傳家。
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
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-[65ch]"
          >
            <h3 className="font-han text-[25px] tracking-[0.06em]">硯之千年・年表</h3>
            <p className="mt-3 font-display italic text-[15px] tracking-[0.04em] text-[var(--fg-muted)]" lang="en">
              A timeline · two thousand years
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-px bg-[var(--rule)] border-y border-[var(--rule)]">
            {timeline.map((t, i) => (
              <motion.div
                key={t.era}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="bg-[var(--bg)] p-7 flex flex-col gap-4 relative group"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-cursive text-[72px] leading-none text-[var(--gold)] group-hover:text-[var(--accent)] transition-colors duration-700">
                    {t.era}
                  </span>
                  <span className="font-display italic text-[15px] tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
                    {t.eraEn}
                  </span>
                </div>
                <span className="font-display italic text-[15px] tracking-[0.04em] text-[var(--fg-muted)]" lang="en">
                  {t.years}
                </span>
                <span className="block w-8 rule" />
                <h4 className="font-han text-[17px] tracking-[0.1em] text-[var(--fg)]">
                  {t.title}
                </h4>
                <p className="font-han text-[14px] leading-[1.9] tracking-[0.04em] text-[var(--fg-muted)]">
                  {t.body}
                </p>
                <span className="absolute top-4 right-4 font-display italic text-[15px] tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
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
              ch: "Stone",
              zh: "辨石",
              body: "先認顏色：端硯偏紫，歙硯青黑，洮河硯綠，澄泥硯是河泥燒成的黃褐。再認花紋：端硯看石眼、青花，歙硯看金星、眉紋。",
              hint: "Stone-eyes belong to Duan; golden stars and brow-stripes belong to She.",
            },
            {
              ch: "Craft",
              zh: "鑒工",
              body: "好的雕刻會讓位給石頭：漂亮的紋理留在硯堂，瑕疵用雕工化掉。雕得滿，有時是為了遮掩。",
              hint: "Restraint is the Song. Ostentation is the dilution.",
            },
            {
              ch: "Spirit",
              zh: "得意",
              body: "磨墨要慢，古人說「磨墨如病夫」。那幾分鐘不是浪費時間，是讓心先靜下來，再下筆。",
              hint: "An inkstone is not an object; it is the first reader of every brushstroke.",
            },
          ].map((p, i) => (
            <motion.div
              key={p.zh}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="bg-[var(--bg)] p-10"
            >
              <p className="font-display italic text-[15px] tracking-[0.04em] text-[var(--gold)]" lang="en">{p.ch}</p>
              <h4 className="mt-4 font-cursive text-[47px] tracking-[0.08em]">{p.zh}</h4>
              <span className="block mt-5 w-8 rule" />
              <p className="mt-5 font-han text-[16px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
                {p.body}
              </p>
              <p className="mt-4 font-display italic text-[15px] leading-[1.9] tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
                {p.hint}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
