"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { galleryItems } from "@/lib/data";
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <SectionHeader
            chapter="V · Plates"
            kicker="影像志"
            zh="影像志．案頭之微"
            en="Plates · the macro of the desk"
          />
          <p className="max-w-[36ch] font-han text-[15px] tracking-[0.05em] leading-[2.0] text-[var(--fg-muted)]">
            鏡頭之下，硯堂如海，石眼如星。<br />
            <span className="font-display italic text-[12px] tracking-[0.2em] text-[var(--fg-faint)]">
              Through the macro lens, the ink-pool becomes ocean.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[180px] gap-2 md:gap-3">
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
              style={{
                background: `radial-gradient(ellipse 70% 60% at 30% 30%, ${g.hue}, #000)`,
              }}
            >
              {/* Generated texture */}
              <GalleryArt seed={i} hue={g.hue} />

              {/* Overlay grain */}
              <div
                className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
                }}
              />

              {/* Hover label */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-3 left-3 right-3 text-left text-[var(--paper)] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-700">
                <p className="font-han text-[14px] tracking-[0.3em]">{g.caption}</p>
                <p className="font-display italic text-[11px] tracking-[0.18em] opacity-70 mt-0.5">
                  {g.detail}
                </p>
              </div>

              <span className="absolute top-2 right-2 font-display italic text-[9px] tracking-[0.25em] text-[var(--paper)]/60">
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
              className="relative w-full max-w-[1180px] max-h-[88vh] flex flex-col border border-[var(--rule-strong)] bg-[#0a0807]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar — running titles + counter + close */}
              <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--paper)]/10 text-[var(--paper)]/80">
                <div className="flex items-baseline gap-4">
                  <span className="font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)]">
                    PLATE {String(active + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
                  </span>
                  <span className="block w-8 h-px bg-[var(--paper)]/20" />
                  <span className="hidden md:inline font-han text-[12px] tracking-[0.45em]">
                    影像志・館藏微觀
                  </span>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="h-9 w-9 grid place-items-center text-[var(--paper)]/70 hover:text-[var(--paper)] hover:border-[var(--cinnabar)] hover:bg-[var(--cinnabar)]/30 border border-[var(--paper)]/20 transition"
                  aria-label="close"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </header>

              {/* Image stage — flexible height, capped */}
              <div
                className="relative flex-1 min-h-[300px] max-h-[60vh] overflow-hidden"
                style={{
                  background: `radial-gradient(ellipse 70% 60% at 30% 30%, ${galleryItems[active].hue}, #000)`,
                }}
              >
                <GalleryArt seed={active} hue={galleryItems[active].hue} large />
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
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center text-[var(--paper)]/75 hover:text-[var(--paper)] border border-[var(--paper)]/15 hover:border-[var(--paper)]/45 hover:bg-black/40 backdrop-blur-sm transition"
                  aria-label="prev"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={() => setActive((i) => (i! + 1) % galleryItems.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 grid place-items-center text-[var(--paper)]/75 hover:text-[var(--paper)] border border-[var(--paper)]/15 hover:border-[var(--paper)]/45 hover:bg-black/40 backdrop-blur-sm transition"
                  aria-label="next"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>

              {/* Caption block */}
              <div className="grid md:grid-cols-12 gap-6 px-6 md:px-10 py-7 border-t border-[var(--paper)]/10 text-[var(--paper)]">
                <div className="md:col-span-5">
                  <h3 className="font-semi text-[26px] md:text-[30px] leading-[1.25] tracking-[0.1em]">
                    {galleryItems[active].caption}
                  </h3>
                  <p className="font-display italic text-[14px] tracking-[0.2em] text-[var(--paper)]/65 mt-2">
                    {galleryItems[active].detail}
                  </p>
                </div>
                <div className="md:col-span-7 md:border-l md:border-[var(--paper)]/10 md:pl-8">
                  <p className="font-han text-[14px] leading-[2.0] tracking-[0.04em] text-[var(--paper)]/85 max-w-[58ch]">
                    {galleryItems[active].body ?? galleryItems[active].detail}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-[11px] tracking-[0.3em] text-[var(--paper)]/55">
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
    <kbd className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 border border-[var(--paper)]/25 font-display italic text-[11px] text-[var(--paper)]/70 bg-[var(--paper)]/5">
      {children}
    </kbd>
  );
}

function GalleryArt({ seed, hue, large = false }: { seed: number; hue: string; large?: boolean }) {
  // Pseudo-random configurations driven by seed for variety
  const pat = seed % 5;
  const id = `gal-${seed}`;
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`bg-${id}`} cx="40%" cy="35%" r="80%">
          <stop offset="0%" stopColor={hue} />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <filter id={`blur-${id}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`noise-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.25 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width="800" height="600" fill={`url(#bg-${id})`} />

      {pat === 0 && (
        <>
          {/* Macro stone surface */}
          <ellipse cx="380" cy="280" rx="320" ry="220" fill={lighten(hue, 0.12)} opacity="0.7" filter={`url(#blur-${id})`} />
          <ellipse cx="420" cy="320" rx="120" ry="60" fill="rgba(0,0,0,0.7)" />
          {Array.from({ length: 7 }).map((_, i) => (
            <circle key={i}
              cx={250 + i * 60 + ((i * 47) % 20)}
              cy={420 + ((i * 71) % 60)}
              r={3 + (i % 3)}
              fill="#d4b583" opacity="0.6"
            />
          ))}
        </>
      )}
      {pat === 1 && (
        <>
          {/* Inscription / strokes */}
          <rect width="800" height="600" fill="rgba(0,0,0,0.3)" />
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i}
              d={`M ${100 + i * 130} 100 Q ${130 + i * 130} 300 ${100 + i * 130} 500`}
              stroke="rgba(245,239,228,0.7)" strokeWidth="3" fill="none" opacity={0.7 - i * 0.1}
            />
          ))}
          <path d="M 80 80 L 720 80 L 720 520 L 80 520 Z" fill="none" stroke="rgba(184,153,104,0.4)" strokeWidth="0.8" />
        </>
      )}
      {pat === 2 && (
        <>
          {/* Frost figure — fish-brain frost */}
          <ellipse cx="400" cy="300" rx="320" ry="180" fill={lighten(hue, 0.18)} opacity="0.6" filter={`url(#blur-${id})`} />
          <ellipse cx="400" cy="300" rx="240" ry="110" fill="rgba(245,239,228,0.12)" filter={`url(#blur-${id})`} />
          <ellipse cx="380" cy="290" rx="160" ry="70" fill="rgba(245,239,228,0.18)" />
          <ellipse cx="400" cy="295" rx="180" ry="80" fill="none" stroke="rgba(245,239,228,0.25)" strokeWidth="0.6" />
          {/* Inner ridges — like cellular fish-brain pattern */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const x = 400 + Math.cos(a) * (60 + (i % 3) * 20);
            const y = 300 + Math.sin(a) * (28 + (i % 4) * 10);
            return (
              <ellipse key={i}
                cx={x} cy={y}
                rx={12 + (i % 3) * 6}
                ry={6 + (i % 2) * 3}
                fill="none" stroke="rgba(245,239,228,0.22)" strokeWidth="0.5"
                transform={`rotate(${i * 30} ${x} ${y})`}
              />
            );
          })}
          <circle cx="400" cy="300" r="12" fill="rgba(245,239,228,0.4)" />
          <circle cx="400" cy="300" r="6" fill="rgba(255,255,255,0.6)" />
          {/* Surrounding sparse frost dots */}
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={`d${i}`}
              cx={(i * 137 + 17) % 800}
              cy={(i * 211 + 31) % 600}
              r={0.6 + ((i * 11) % 3) * 0.4}
              fill="rgba(245,239,228,0.35)"
              opacity={0.25 + ((i * 19) % 50) / 120}
            />
          ))}
        </>
      )}
      {pat === 3 && (
        <>
          {/* Carving detail */}
          <path d="M 100 500 Q 400 100 700 500"
            stroke="rgba(184,153,104,0.5)" strokeWidth="1.4" fill="none" />
          <path d="M 120 480 Q 400 130 680 480"
            stroke="rgba(184,153,104,0.3)" strokeWidth="1" fill="none" />
          <path d="M 200 200 Q 400 380 600 200"
            stroke="rgba(245,239,228,0.4)" strokeWidth="1.2" fill="none" />
          {/* Seal */}
          <rect x="600" y="450" width="80" height="80" fill="rgba(139,44,32,0.65)" stroke="rgba(139,44,32,0.85)" strokeWidth="2" />
          <text x="640" y="500" fontSize="36" fontFamily="serif" fill="rgba(245,239,228,0.85)" textAnchor="middle">
            硯
          </text>
        </>
      )}
      {pat === 4 && (
        <>
          {/* Studio scene */}
          <rect x="0" y="420" width="800" height="180" fill="rgba(0,0,0,0.55)" />
          <rect x="0" y="418" width="800" height="2" fill="rgba(184,153,104,0.4)" />
          {/* paper roll */}
          <rect x="120" y="380" width="280" height="38" fill="rgba(245,239,228,0.85)" />
          <rect x="120" y="380" width="280" height="2" fill="rgba(184,153,104,0.5)" />
          <rect x="120" y="416" width="280" height="2" fill="rgba(184,153,104,0.5)" />
          {/* inkstone silhouette */}
          <ellipse cx="540" cy="412" rx="80" ry="14" fill="rgba(0,0,0,0.7)" />
          <ellipse cx="540" cy="408" rx="80" ry="22" fill="rgba(20,15,12,1)" />
          <ellipse cx="540" cy="402" rx="40" ry="10" fill="#000" />
          {/* tea cup */}
          <circle cx="700" cy="400" r="22" fill="rgba(20,15,12,1)" />
          <circle cx="700" cy="398" r="16" fill="rgba(245,239,228,0.06)" />
          {/* light shaft */}
          <rect x="0" y="0" width="800" height="600" fill={`url(#bg-${id})`} opacity="0" />
          <path d="M 100 0 L 200 0 L 500 600 L 400 600 Z" fill="rgba(245,239,228,0.06)" />
        </>
      )}

      <rect width="800" height="600" filter={`url(#noise-${id})`} fill={hue} opacity="0.18" style={{ mixBlendMode: "overlay" } as any} />
      {large && <rect x="20" y="20" width="760" height="560" fill="none" stroke="rgba(184,153,104,0.25)" />}
    </svg>
  );
}

function lighten(hex: string, amt: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  const r = Math.min(255, ((n >> 16) & 255) + 255 * amt);
  const g = Math.min(255, ((n >> 8) & 255) + 255 * amt);
  const b = Math.min(255, (n & 255) + 255 * amt);
  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}
