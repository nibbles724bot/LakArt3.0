"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { galleryItems } from "@/lib/data";
import PlateArt from "./PlateArt";
import SectionHeader from "./SectionHeader";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (active === null) return;
      if (e.key === "ArrowRight") setActive((i) => (i! + 1) % galleryItems.length);
      if (e.key === "ArrowLeft")
        setActive((i) => (i! - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener("keydown", onKey);
    if (active !== null) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="gallery" className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev-2) 50%, var(--bg) 100%)",
      }}
    >
      <div className="px-6 md:px-10 mx-auto max-w-[1640px]">
        <div className="mb-16 max-w-[65ch]">
          <SectionHeader
            zh="影像志．案頭之微"
            en="Plates · the macro of the desk"
          />
          <p className="mt-8 font-han text-[15px] tracking-[0.05em] leading-[2.0] text-[var(--fg-muted)]">
            鏡頭之下，硯堂如海，石眼如星。
            <span className="block mt-2 font-display italic text-[12px] tracking-[0.2em] text-[var(--fg-faint)]">
              Through the macro lens, the ink-pool becomes ocean.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[140px] md:auto-rows-[180px] gap-2 md:gap-3">
          {galleryItems.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.9, delay: (i % 6) * 0.08 }}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden border border-[var(--rule)] group ${
                g.height === 2 ? "row-span-2" : ""
              }`}
            >
              {/* Generated texture */}
              <PlateArt id={g.id} caption={g.caption} />

              {/* Hover label */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(28,36,34,0.78)] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-paper">
                <p className="font-han text-[14px] tracking-[0.3em]">{g.caption}</p>
                <p className="font-display italic text-[11px] tracking-[0.18em] opacity-70 mt-0.5">
                  {g.detail}
                </p>
              </div>

              <span className="absolute top-2 right-2 font-display italic text-[11px] tracking-[0.15em] bg-ink/60 px-1.5 text-paper">
                PL. {String(i + 1).padStart(2, "0")}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] lightbox-backdrop flex items-center justify-center px-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[1180px] max-h-[92vh] overflow-y-auto flex flex-col border border-[var(--rule-strong)] bg-[var(--bg-elev)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar — running titles + counter + close */}
              <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--rule-strong)] text-[var(--fg-muted)]">
                <div className="flex items-baseline gap-4">
                  <span className="font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)]">
                    PLATE {String(active + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
                  </span>
                  <span className="block w-8 h-px bg-[var(--rule-strong)]" />
                  <span className="hidden md:inline font-han text-[12px] tracking-[0.45em]">
                    影像志・館藏微觀
                  </span>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="h-9 w-9 grid place-items-center text-[var(--fg-muted)] hover:text-[var(--fg-muted)] hover:border-[var(--cinnabar)] hover:bg-[var(--cinnabar)]/30 border border-[var(--rule-strong)] transition"
                  aria-label="close"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </header>

              {/* Image stage — flexible height, capped */}
              <div
                className="stage relative h-[46vh] shrink-0 md:h-[54vh] overflow-hidden"
              >
                <PlateArt id={galleryItems[active].id} caption={galleryItems[active].caption} large />
                {/* corner ticks */}
                {[
                  "top-3 left-3 border-t border-l",
                  "top-3 right-3 border-t border-r",
                  "bottom-3 left-3 border-b border-l",
                  "bottom-3 right-3 border-b border-r",
                ].map((c) => (
                  <span key={c} className={`absolute ${c} w-3 h-3 border-[var(--gold)]/55`} />
                ))}

                {/* nav arrows */}
                <button
                  onClick={() => setActive((i) => (i! - 1 + galleryItems.length) % galleryItems.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center text-[var(--fg-muted)] hover:text-[var(--fg-muted)] border border-[var(--rule-strong)] hover:border-[var(--rule-strong)] bg-[var(--bg-elev)] transition"
                  aria-label="prev"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={() => setActive((i) => (i! + 1) % galleryItems.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center text-[var(--fg-muted)] hover:text-[var(--fg-muted)] border border-[var(--rule-strong)] hover:border-[var(--rule-strong)] bg-[var(--bg-elev)] transition"
                  aria-label="next"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>

              {/* Caption block */}
              <div className="grid md:grid-cols-12 gap-6 px-6 md:px-10 py-7 border-t border-[var(--rule-strong)] text-[var(--fg-muted)]">
                <div className="md:col-span-5">
                  <h3 className="font-semi text-[26px] md:text-[30px] leading-[1.25] tracking-[0.1em]">
                    {galleryItems[active].caption}
                  </h3>
                  <p className="font-display italic text-[14px] tracking-[0.2em] text-[var(--fg-muted)] mt-2">
                    {galleryItems[active].detail}
                  </p>
                </div>
                <div className="md:col-span-7 md:border-l md:border-[var(--rule-strong)] md:pl-8">
                  <p className="font-han text-[14px] leading-[2.0] tracking-[0.04em] text-[var(--fg-muted)] max-w-[58ch]">
                    {galleryItems[active].body ?? galleryItems[active].detail}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-[11px] tracking-[0.3em] text-[var(--fg-muted)]">
                    <span className="font-display italic">
                      {galleryItems[active].meta ?? "Museum-grade plate"}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-2">
                        <KbdLight>esc</KbdLight>
                        <span className="font-han">關閉</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <KbdLight>←</KbdLight>
                        <KbdLight>→</KbdLight>
                        <span className="font-han">前後</span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function KbdLight({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 border border-[var(--rule-strong)] font-display italic text-[11px] text-[var(--fg-muted)] bg-transparent">
      {children}
    </kbd>
  );
}
