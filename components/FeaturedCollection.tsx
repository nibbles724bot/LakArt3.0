"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { featuredCollection } from "@/lib/data";
import { InkstoneArt, formForIndex } from "./Inkstone";
import SectionHeader from "./SectionHeader";

export default function FeaturedCollection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const idx = featuredCollection.findIndex((x) => x.id === active);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") {
        setActive(featuredCollection[(idx + 1) % featuredCollection.length].id);
      }
      if (e.key === "ArrowLeft") {
        setActive(
          featuredCollection[(idx - 1 + featuredCollection.length) % featuredCollection.length].id
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section
      id="collection"
      className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev) 50%, var(--bg) 100%)",
      }}
    >
      <span className="hidden min-[1840px]:block absolute right-10 top-32 vertical-rl font-han text-[12px] tracking-[0.6em] text-[var(--fg-faint)]">
        參・典藏選粹
      </span>

      <div className="mx-auto max-w-[1640px]">
        <div className="mb-20 max-w-[65ch]">
          <SectionHeader
            zh="館藏選粹．六方名器"
            en="Six masterworks · selected from the archive"
          />
          <p className="mt-8 font-han text-[16px] leading-[2.0] tracking-[0.06em] text-[var(--fg-muted)]">
            每一方皆獨立成卷．以斷代、產地、銘識、流傳為四條經緯。
            <span className="block mt-2 font-display italic text-[14px] text-[var(--fg-faint)] tracking-[0.2em]">
              Each catalog entry is a small monograph.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-[var(--rule)] border border-[var(--rule)]">
          {featuredCollection.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: (i % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="card-lift relative bg-[var(--bg)] p-8 md:p-10 flex flex-col gap-6 group cursor-pointer"
              onClick={() => setActive(item.id)}
            >
              {/* Catalog number */}
              <div className="flex items-baseline justify-between text-[var(--fg-faint)]">
                <span className="font-display italic text-[14px] tracking-[0.3em]">
                  {item.catalogNumber}
                </span>
                <span className="font-han text-[11px] tracking-[0.5em]">
                  {String(i + 1).padStart(2, "0")} / {String(featuredCollection.length).padStart(2, "0")}
                </span>
              </div>

              {/* Image area */}
              <div
                className="relative aspect-[4/3] overflow-hidden"
                style={{
                  background:
                    `radial-gradient(ellipse 70% 60% at 50% 35%, ${item.hue}cc, ${item.hue} 60%, #000 100%)`,
                }}
              >
                {/* Light wash */}
                <div className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 40% at 30% 20%, rgba(245,239,228,0.18), transparent 65%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-[1500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
                  <InkstoneArt
                    hue={item.hue}
                    form={formForIndex(i)}
                    marking={item.marking}
                    inscription={item.inscription}
                    className="w-[78%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
                  />
                </div>
                {/* Vignette */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.45) 100%)" }}
                />
                {/* Corner ticks */}
                {[
                  "top-2 left-2 border-t border-l",
                  "top-2 right-2 border-t border-r",
                  "bottom-2 left-2 border-b border-l",
                  "bottom-2 right-2 border-b border-r",
                ].map((c) => (
                  <span key={c} className={`absolute ${c} w-2.5 h-2.5 border-[var(--gold)]/50`} />
                ))}
              </div>

              {/* Museum label */}
              <div className="flex flex-col gap-3 text-[var(--fg)]">
                <div>
                  <h3 className="font-han text-[23px] leading-[1.4] tracking-[0.06em]">
                    {item.nameZh}
                  </h3>
                  <p className="font-display italic text-[15px] tracking-[0.18em] text-[var(--fg-muted)] mt-1">
                    {item.nameEn}
                  </p>
                </div>

                <span className="block w-10 rule" />

                <dl className="grid grid-cols-3 gap-x-3 gap-y-2 text-[12px] tracking-[0.15em]">
                  <dt className="font-han text-[var(--fg-faint)]">斷代</dt>
                  <dd className="col-span-2 font-han text-[var(--fg-muted)]">{item.dynasty}</dd>
                  <dt className="font-han text-[var(--fg-faint)]">石材</dt>
                  <dd className="col-span-2 font-han text-[var(--fg-muted)]">{item.material}</dd>
                  <dt className="font-han text-[var(--fg-faint)]">尺寸</dt>
                  <dd className="col-span-2 font-display italic text-[var(--fg-muted)]">
                    {item.dimensions}
                  </dd>
                </dl>

                <p className="mt-2 font-han text-[15px] leading-[1.9] tracking-[0.04em] text-[var(--fg-muted)] line-clamp-3">
                  {item.significance}
                </p>

                <div className="pt-4 mt-2 border-t border-[var(--rule)] flex items-center justify-between text-[var(--fg-faint)]">
                  <span className="font-han text-[11px] tracking-[0.5em]">細覽 · view entry</span>
                  <span className="text-[var(--gold)] transition-transform duration-700 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center gap-6">
          <span className="block w-16 rule" />
          <p className="font-han text-[14px] tracking-[0.5em] text-[var(--fg-muted)]">
            完整圖錄正在數位化中・敬請致函索閱
          </p>
          <span className="block w-16 rule" />
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <CollectionModal
            id={active}
            onClose={() => setActive(null)}
            onPrev={() => {
              const idx = featuredCollection.findIndex((x) => x.id === active);
              setActive(
                featuredCollection[(idx - 1 + featuredCollection.length) % featuredCollection.length].id
              );
            }}
            onNext={() => {
              const idx = featuredCollection.findIndex((x) => x.id === active);
              setActive(featuredCollection[(idx + 1) % featuredCollection.length].id);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function CollectionModal({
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
  const item = featuredCollection.find((x) => x.id === id);
  if (!item) return null;
  const idx = featuredCollection.indexOf(item);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] lightbox-backdrop flex items-center justify-center px-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-${item.id}`}
    >
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1100px] grid md:grid-cols-2 gap-0 border border-[var(--rule)] bg-[var(--bg)] max-h-[92vh] overflow-y-auto no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative aspect-[4/3] md:aspect-auto"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 35%, ${item.hue}cc, ${item.hue} 60%, #000 100%)`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <InkstoneArt
              hue={item.hue}
              form={formForIndex(idx)}
              marking={item.marking}
              inscription={item.inscription}
              className="w-[82%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
            />
          </div>
          <div className="absolute top-4 left-4 text-[var(--paper)]/80">
            <p className="font-display italic text-[12px] tracking-[0.3em]">
              {item.catalogNumber}
            </p>
          </div>
          {/* Frame ticks */}
          {[
            "top-2 left-2 border-t border-l",
            "top-2 right-2 border-t border-r",
            "bottom-2 left-2 border-b border-l",
            "bottom-2 right-2 border-b border-r",
          ].map((c) => (
            <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]/60`} />
          ))}
        </div>
        <div className="p-8 md:p-12 flex flex-col gap-5">
          <div className="flex items-center justify-between text-[var(--fg-faint)]">
            <span className="font-display italic text-[12px] tracking-[0.3em]">
              {String(idx + 1).padStart(2, "0")} / {String(featuredCollection.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                aria-label="previous"
                className="h-8 w-8 grid place-items-center border border-[var(--rule)] hover:border-[var(--rule-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                ‹
              </button>
              <button
                onClick={onNext}
                aria-label="next"
                className="h-8 w-8 grid place-items-center border border-[var(--rule)] hover:border-[var(--rule-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                ›
              </button>
              <button
                onClick={onClose}
                aria-label="close"
                className="h-8 w-8 grid place-items-center border border-[var(--rule)] hover:border-[var(--cinnabar)] hover:text-[var(--cinnabar)] text-[var(--fg-muted)] transition ml-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          <div id={`modal-${item.id}`}>
            <h3 className="font-han text-[32px] leading-[1.3] tracking-[0.04em]">
              {item.nameZh}
            </h3>
            <p className="font-display italic text-[17px] tracking-[0.18em] text-[var(--fg-muted)] mt-2">
              {item.nameEn}
            </p>
          </div>
          <span className="block w-10 rule" />
          <dl className="grid grid-cols-3 gap-x-4 gap-y-3 text-[14px] tracking-[0.12em]">
            <dt className="font-han text-[var(--fg-faint)]">斷代</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">
              {item.dynasty}
              <span className="block text-[11px] mt-0.5 italic font-display tracking-[0.18em]">
                {item.dynastyEn}
              </span>
            </dd>
            <dt className="font-han text-[var(--fg-faint)]">石材</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">
              {item.material}
              <span className="block text-[11px] mt-0.5 italic font-display tracking-[0.18em]">
                {item.materialEn}
              </span>
            </dd>
            <dt className="font-han text-[var(--fg-faint)]">尺寸</dt>
            <dd className="col-span-2 font-display italic text-[var(--fg-muted)]">
              {item.dimensions}
            </dd>
            <dt className="font-han text-[var(--fg-faint)]">流傳</dt>
            <dd className="col-span-2 font-han text-[var(--fg-muted)]">
              {item.provenance}
            </dd>
          </dl>
          <p className="mt-4 font-han text-[16px] leading-[2.0] tracking-[0.05em] text-[var(--fg)]/85">
            {item.significance}
          </p>

          <div className="mt-auto pt-6 border-t border-[var(--rule)] flex items-center justify-between text-[11px] tracking-[0.3em] text-[var(--fg-faint)]">
            <span className="flex items-center gap-2">
              <Kbd>esc</Kbd>
              <span className="font-han">關閉</span>
            </span>
            <span className="flex items-center gap-2">
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
              <span className="font-han">上下件</span>
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 border border-[var(--rule-strong)] font-display italic text-[11px] tracking-[0.1em] text-[var(--fg-muted)] bg-[var(--bg-elev)]">
      {children}
    </kbd>
  );
}
