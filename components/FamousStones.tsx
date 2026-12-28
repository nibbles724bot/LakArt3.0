"use client";

import Gloss from "./Gloss";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import { famousStones } from "@/lib/data";
import { InkstoneArt, formForIndex } from "./Inkstone";
import { useDialog } from "./useDialog";
import { withBase } from "@/lib/path";
import SectionHeader from "./SectionHeader";

export default function FamousStones() {
  const [active, setActive] = useState<string | null>(null);

  const step = (by: number) => {
    const n = famousStones.length;
    const idx = famousStones.findIndex((x) => x.id === active);
    setActive(famousStones[(idx + by + n) % n].id);
  };

  return (
    <section
      id="collection"
      className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev) 50%, var(--bg) 100%)",
      }}
    >
      <span className="hidden min-[1840px]:block absolute right-10 top-32 vertical-rl font-han text-meta tracking-[0.6em] text-[var(--fg-faint)]">
        參・名硯圖解
      </span>

      <div className="mx-auto max-w-[1640px]">
        <div className="mb-20 max-w-[36rem]">
          <SectionHeader
            zh="六種名硯"
            en="Six famous kinds, and how to recognise them"
          />
          <p className="mt-8 font-han text-copy leading-[2.0] tracking-[0.06em] text-[var(--fg-muted)]">
            每一種看三件事：產在哪裡、一眼怎麼認、哪裡最容易弄錯。
            <span className="block mt-2 font-display italic text-label text-[var(--fg-faint)] tracking-[0.04em]" lang="en">
              Illustrations of stone types, not objects from a collection.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-[var(--rule)] border border-[var(--rule)]">
          {famousStones.map((item, i) => (
            <m.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[var(--bg)] p-6 md:p-10 flex flex-col gap-6 group transition-colors duration-300 hover:bg-[var(--bg-elev)]"
            >
              {/* Label */}
              <div className="flex items-baseline justify-between text-[var(--fg-faint)]">
                <span className="font-display italic text-label tracking-[0.04em]" lang="en">
                  Illustration
                </span>
                <span className="font-han text-meta tracking-[0.1em]">
                  {String(i + 1).padStart(2, "0")} / {String(famousStones.length).padStart(2, "0")}
                </span>
              </div>

              {/* Image area */}
              <div
                className="stage relative aspect-[4/3] overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-[1500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
                  <InkstoneArt
                    hue={item.hue}
                    form={formForIndex(i)}
                    marking={item.marking}
                    className="w-[78%]"
                  />
                </div>
                {/* Corner ticks */}
                {[
                  "top-2 left-2 border-t border-l",
                  "top-2 right-2 border-t border-r",
                  "bottom-2 left-2 border-b border-l",
                  "bottom-2 right-2 border-b border-r",
                ].map((c) => (
                  <span key={c} className={`absolute ${c} w-2.5 h-2.5 border-[var(--gold)]`} />
                ))}
              </div>

              {/* Text */}
              <div className="flex flex-col gap-3 text-[var(--fg)]">
                <div>
                  <h3 className="font-han text-title leading-[1.4] tracking-[0.06em]">
                    <button type="button" aria-haspopup="dialog" onClick={() => setActive(item.id)} className="text-left after:absolute after:inset-0 after:content-[''] group-hover:text-[var(--accent-text)] transition-colors">
                      {item.nameZh}
                    </button>
                  </h3>
                  <p className="font-display italic text-label tracking-[0.04em] text-[var(--fg-muted)] mt-1" lang="en">
                    {item.nameEn}
                  </p>
                </div>

                <span className="block w-10 rule" />

                <dl className="grid grid-cols-3 gap-x-3 gap-y-2 text-meta tracking-[0.1em]">
                  <dt className="font-han text-[var(--fg-faint)]">產地</dt>
                  <dd className="col-span-2 font-han text-[var(--fg-muted)]">{item.place}</dd>
                  <dt className="font-han text-[var(--fg-faint)]">材質</dt>
                  <dd className="col-span-2 font-han text-[var(--fg-muted)]">{item.material}</dd>
                </dl>

                <p className="mt-2 font-han text-copy leading-[1.9] tracking-[0.04em] text-[var(--fg-muted)]">
                  <Gloss>{item.look}</Gloss>
                </p>

                <div aria-hidden className="pt-4 mt-2 border-t border-[var(--rule)] flex items-center justify-between text-[var(--fg-faint)]">
                  <span className="font-han text-meta tracking-[0.1em]">細覽</span>
                  <span className="text-[var(--gold)] transition-transform duration-700 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </m.article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center gap-6">
          <span className="block w-16 rule" />
          <p className="font-han text-meta tracking-[0.1em] text-[var(--fg-muted)]">
            想看更多石種與花紋，請到硯學入門
          </p>
          <span className="block w-16 rule" />
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <StoneModal
            key="collection"
            id={active}
            onClose={() => setActive(null)}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function StoneModal({
  id,
  onClose,
  onPrev,
  onNext,
}: {
  id: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = famousStones.find((x) => x.id === id);
  const dialog = useDialog(true, { onClose, onPrev, onNext });
  if (!item) return null;
  const idx = famousStones.indexOf(item);
  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] lightbox-backdrop flex items-center justify-center px-3 md:px-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-${item.id}`}
    >
      <m.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        ref={dialog}
        tabIndex={-1}
        className="relative w-full max-w-[1100px] outline-none grid md:grid-cols-2 gap-0 border border-[var(--rule)] bg-[var(--bg)] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="stage relative aspect-[4/3] md:aspect-auto"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <InkstoneArt
              hue={item.hue}
              form={formForIndex(idx)}
              marking={item.marking}
              className="w-[82%]"
            />
          </div>
          <div className="absolute top-4 left-4 text-[var(--fg-muted)]">
            <p className="font-display italic text-label tracking-[0.04em]" lang="en">
              Illustration
            </p>
          </div>
          {/* Frame ticks */}
          {[
            "top-2 left-2 border-t border-l",
            "top-2 right-2 border-t border-r",
            "bottom-2 left-2 border-b border-l",
            "bottom-2 right-2 border-b border-r",
          ].map((c) => (
            <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]`} />
          ))}
        </div>
        <div className="p-8 md:p-12 flex flex-col gap-5">
          <div className="flex items-center justify-between text-[var(--fg-faint)]">
            <span className="font-display italic text-label tracking-[0.04em]" lang="en">
              {String(idx + 1).padStart(2, "0")} / {String(famousStones.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                aria-label="上一種"
                className="h-11 w-11 grid place-items-center border border-[var(--rule)] hover:border-[var(--rule-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                ‹
              </button>
              <button
                onClick={onNext}
                aria-label="下一種"
                className="h-11 w-11 grid place-items-center border border-[var(--rule)] hover:border-[var(--rule-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                ›
              </button>
              <button
                onClick={onClose}
                aria-label="關閉"
                className="h-11 w-11 grid place-items-center border border-[var(--rule)] hover:border-[var(--cinnabar)] hover:text-[var(--cinnabar)] text-[var(--fg-muted)] transition ml-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          <div id={`modal-${item.id}`}>
            <h3 className="font-han text-show leading-[1.3] tracking-[0.04em]">
              {item.nameZh}
            </h3>
            <p className="font-display italic text-copy tracking-[0.04em] text-[var(--fg-muted)] mt-2" lang="en">
              {item.nameEn}
            </p>
          </div>
          <span className="block w-10 rule" />
          <dl className="grid grid-cols-3 gap-x-4 gap-y-3 text-meta tracking-[0.1em]">
            <dt className="font-han text-[var(--fg-faint)]">產地</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">{item.place}</dd>
            <dt className="font-han text-[var(--fg-faint)]">材質</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">
              {item.material}
              <span className="block text-label mt-0.5 italic font-display tracking-[0.04em]" lang="en">
                {item.materialEn}
              </span>
            </dd>
            <dt className="font-han text-[var(--fg-faint)]">易錯</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">
              <Gloss>{item.trap}</Gloss>
            </dd>
          </dl>
          <p className="mt-4 font-han text-copy leading-[2.0] tracking-[0.05em] text-[var(--fg)]">
            <Gloss>{item.look}</Gloss>
          </p>
          <p><a href={withBase(`/learn#${item.to}`)} className="btn-primary">深入看這種硯</a></p>

          <div aria-hidden className="mt-auto pt-6 border-t border-[var(--rule)] hidden md:flex items-center justify-between text-meta tracking-[0.1em] text-[var(--fg-faint)]">
            <span className="flex items-center gap-2">
              <Kbd>esc</Kbd>
              <span className="font-han">關閉</span>
            </span>
            <span className="flex items-center gap-2">
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
              <span className="font-han">前後</span>
            </span>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 border border-[var(--rule-strong)] font-display italic text-meta tracking-[0.04em] text-[var(--fg-muted)] bg-[var(--bg-elev)]" lang="en">
      {children}
    </kbd>
  );
}
