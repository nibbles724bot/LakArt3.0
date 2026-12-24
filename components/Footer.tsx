"use client";

import { withBase } from "@/lib/path";
import Logo from "./Logo";

export default function Footer() {
  const year = 2026;
  return (
    <footer
      className="relative pt-32 pb-12 px-6 md:px-10 border-t border-[var(--rule)] overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-elev) 0%, var(--bg) 100%)",
      }}
    >
      {/* Faded architectural character */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center font-cursive select-none"
        style={{
          fontSize: "clamp(20rem, 36vw, 40rem)",
          color: "rgba(184,153,104,0.025)",
          lineHeight: 1,
          marginTop: "8%",
        }}
      >
        藏
      </span>

      {/* Closing seal — top center */}
      <div className="relative mx-auto max-w-[1640px] flex items-center justify-center mb-20">
        <span className="block flex-1 h-px bg-gradient-to-r from-transparent via-[var(--rule-strong)] to-[var(--gold)]/60" />
        <span className="px-6 font-display italic text-[12px] tracking-[0.4em] text-[var(--fg-muted)]">
          fin · 卷終
        </span>
        <span className="block flex-1 h-px bg-gradient-to-l from-transparent via-[var(--rule-strong)] to-[var(--gold)]/60" />
      </div>

      <div className="relative mx-auto max-w-[1640px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Brand block */}
        <div className="lg:col-span-5">
          <Logo size={64} />
          <p className="mt-8 font-semi text-[23px] tracking-[0.18em] text-[var(--fg)]">
            千年硯韻
          </p>
          <p className="mt-1 font-display italic text-[14px] tracking-[0.25em] text-[var(--fg-muted)]">
            A Lak Arts initiative · Digital Museum of Chinese Inkstones
          </p>
          <p className="mt-7 max-w-[42ch] font-han text-[15px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
            一位三十載硯緣的私人藏家，匯五百方稀世名器，為全球華人讀者打造一座數位
            博物館——以期硯之文脈，不囿於書齋，得以與天下同好共觀、共究、共傳。
          </p>
          <p className="mt-5 font-display italic text-[14px] leading-[1.9] tracking-[0.18em] text-[var(--fg-faint)]">
            A private archive of five hundred rare inkstones, opened to scholars,
            curators, and the curious, wherever a brush still touches paper.
          </p>
        </div>

        {/* Sitemap */}
        <div className="lg:col-span-3">
          <p className="font-display italic text-[14px] tracking-[0.3em] text-[var(--gold)] mb-5">
            Index · 目 次
          </p>
          <ul className="space-y-3 text-[var(--fg-muted)]">
            {[
              ["/#about", "關於藏家", "Collector"],
              ["/#collection", "館藏選粹", "Collection"],
              ["/learn", "硯學入門", "Learn"],
              ["/#gallery", "影像志", "Plates"],
              ["/#recognition", "履歷", "Record"],
              ["/#consultation", "預約交流", "Consult"],
            ].map(([h, zh, en]) => (
              <li key={h}>
                <a href={withBase(h as string)} className="link-underline flex items-baseline justify-between text-[15px]">
                  <span className="font-han tracking-[0.3em]">{zh}</span>
                  <span className="font-display italic text-[11px] tracking-[0.18em] opacity-60">{en}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + QR */}
        <div className="lg:col-span-4">
          <p className="font-display italic text-[14px] tracking-[0.3em] text-[var(--gold)] mb-5">
            Studio · 書 齋
          </p>
          <ul className="space-y-3 text-[var(--fg-muted)] font-han text-[15px] tracking-[0.1em]">
            <li>studio@qiannian-yanyun.art</li>
            <li>WeChat · YanYun-Studio-2026</li>
            <li>Weibo · @千年硯韻</li>
            <li>Instagram · @yanyun.studio</li>
            <li>Xiaohongshu · 千年硯韻</li>
          </ul>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <QrTile label="WeChat" seed={1} />
            <QrTile label="Weibo" seed={2} />
            <QrTile label="小紅書" seed={3} />
          </div>
        </div>
      </div>

      {/* Closing seal stamp + collector mark */}
      <div className="relative mx-auto max-w-[1640px] mt-24 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <ClosingSeal />
          <div className="flex flex-col leading-tight text-[var(--fg-muted)]">
            <span className="font-han text-[14px] tracking-[0.4em]">素心藏硯</span>
            <span className="font-display italic text-[11px] tracking-[0.25em] mt-1">
              Sealed · the Plain Heart Studio
            </span>
          </div>
        </div>

        <div className="flex flex-col md:items-end items-center gap-2 text-[var(--fg-faint)]">
          <p className="font-han text-[12px] tracking-[0.4em]">
            一方・一墨・一念
          </p>
        </div>
      </div>

      <div className="relative mt-12 pt-8 border-t border-[var(--rule)] mx-auto max-w-[1640px] flex flex-col md:flex-row items-center justify-between gap-3 text-[var(--fg-faint)]">
        <p className="font-han text-[12px] tracking-[0.3em]">
          © {year} 樂觀堂 · Lak Arts. All rights reserved.
        </p>
        <BuildMark />
      </div>
    </footer>
  );
}

function BuildMark() {
  const sha = process.env.NEXT_PUBLIC_GIT_SHA_SHORT;
  const fullSha = process.env.NEXT_PUBLIC_GIT_SHA;
  const repo = process.env.NEXT_PUBLIC_GIT_REPO_URL;
  if (!sha) return null;
  const label = `build · ${sha}`;
  const className =
    "font-display italic text-[11px] tracking-[0.3em] text-[var(--fg-faint)] hover:text-[var(--gold)] transition";
  if (repo && fullSha) {
    return (
      <a
        href={`${repo}/commit/${fullSha}`}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`View commit ${sha} on GitHub`}
      >
        {label}
      </a>
    );
  }
  return <span className={className}>{label}</span>;
}

function QrTile({ label, seed }: { label: string; seed: number }) {
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < 13; y++) {
    for (let x = 0; x < 13; x++) {
      const v = ((x + 1) * (y + 1) * seed * 31) % 7;
      if (v < 3) cells.push({ x, y });
    }
  }
  return (
    <div className="aspect-square border border-[var(--rule)] grid place-items-center text-[var(--fg-faint)] relative overflow-hidden hover:border-[var(--gold)] transition group">
      <svg viewBox="0 0 13 13" className="w-full h-full p-2 group-hover:text-[var(--gold)] transition">
        {cells.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width="1" height="1" fill="currentColor" opacity="0.7" />
        ))}
        {[[0, 0], [0, 10], [10, 0]].map(([fx, fy], i) => (
          <g key={i}>
            <rect x={fx} y={fy} width="3" height="3" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <rect x={fx + 1} y={fy + 1} width="1" height="1" fill="currentColor" />
          </g>
        ))}
      </svg>
      <span className="absolute bottom-1 left-1 font-display italic text-[8px] tracking-[0.2em]">
        {label}
      </span>
    </div>
  );
}

function ClosingSeal() {
  return (
    <div className="relative">
      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden>
        <defs>
          <filter id="sealGrain">
            <feTurbulence type="fractalNoise" baseFrequency="2.4" numOctaves="2" seed="9" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0" />
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <rect x="6" y="6" width="64" height="64" fill="#8B2C20" />
        <rect x="6" y="6" width="64" height="64" fill="#8B2C20" filter="url(#sealGrain)" style={{ mixBlendMode: "screen" } as any} opacity="0.6" />
        <rect x="9" y="9" width="58" height="58" fill="none" stroke="rgba(245,239,228,0.3)" strokeWidth="1.4" />
        <text
          x="38"
          y="32"
          textAnchor="middle"
          fill="rgba(245,239,228,0.92)"
          fontFamily="serif"
          fontSize="22"
          letterSpacing="2"
        >
          素
        </text>
        <text
          x="38"
          y="56"
          textAnchor="middle"
          fill="rgba(245,239,228,0.92)"
          fontFamily="serif"
          fontSize="22"
          letterSpacing="2"
        >
          心
        </text>
      </svg>
    </div>
  );
}
