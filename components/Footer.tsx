"use client";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="relative pt-28 pb-12 px-6 md:px-10 border-t border-[var(--rule)]"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-elev) 0%, var(--bg) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1480px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Brand block */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="seal w-12 h-12 text-[12px]">硯</div>
            <div className="leading-tight">
              <p className="font-han text-[16px] tracking-[0.4em] text-[var(--fg)]">千年硯韻</p>
              <p className="font-display italic text-[12px] tracking-[0.25em] text-[var(--fg-muted)]">
                Qian-Nian Yan-Yun · Digital Museum of Chinese Inkstones
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-[42ch] font-han text-[13px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
            一位三十載硯緣的私人藏家，匯五百方稀世名器，為全球華人讀者打造一座數位
            博物館——以期硯之文脈，不囿於書齋，得以與天下同好共觀、共究、共傳。
          </p>
          <p className="mt-6 font-display italic text-[12px] leading-[1.9] tracking-[0.18em] text-[var(--fg-faint)]">
            A private archive of five hundred rare inkstones, opened to scholars,
            curators, and the curious — wherever a brush still touches paper.
          </p>
        </div>

        {/* Sitemap */}
        <div className="lg:col-span-3">
          <p className="font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)] mb-5">
            Index · 目 次
          </p>
          <ul className="space-y-3 text-[var(--fg-muted)]">
            {[
              ["#about", "關於藏家", "Collector"],
              ["#collection", "館藏選粹", "Collection"],
              ["#essay", "硯之為學", "Essay"],
              ["#gallery", "影像志", "Plates"],
              ["#recognition", "履歷", "Record"],
              ["#consultation", "預約交流", "Consult"],
            ].map(([h, zh, en]) => (
              <li key={h}>
                <a href={h} className="link-underline flex items-baseline justify-between text-[13px]">
                  <span className="font-han tracking-[0.3em]">{zh}</span>
                  <span className="font-display italic text-[10px] tracking-[0.18em] opacity-60">{en}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4">
          <p className="font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)] mb-5">
            Studio · 書 齋
          </p>
          <ul className="space-y-3 text-[var(--fg-muted)] font-han text-[13px] tracking-[0.1em]">
            <li>studio@qiannian-yanyun.art</li>
            <li>WeChat · YanYun-Studio-2026</li>
            <li>Weibo · @千年硯韻</li>
            <li>Instagram · @yanyun.studio</li>
            <li>Xiaohongshu · 千年硯韻</li>
          </ul>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {/* QR placeholder */}
            <div className="aspect-square border border-[var(--rule)] grid place-items-center text-[var(--fg-faint)] relative overflow-hidden">
              <QrArt />
              <span className="absolute bottom-1 left-1 font-display italic text-[8px] tracking-[0.2em]">
                WeChat
              </span>
            </div>
            <div className="aspect-square border border-[var(--rule)] grid place-items-center text-[var(--fg-faint)] relative overflow-hidden">
              <QrArt seed={2} />
              <span className="absolute bottom-1 left-1 font-display italic text-[8px] tracking-[0.2em]">
                Weibo
              </span>
            </div>
            <div className="aspect-square border border-[var(--rule)] grid place-items-center text-[var(--fg-faint)] relative overflow-hidden">
              <QrArt seed={3} />
              <span className="absolute bottom-1 left-1 font-display italic text-[8px] tracking-[0.2em]">
                小紅書
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-[var(--rule)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[var(--fg-faint)]">
        <p className="font-han text-[11px] tracking-[0.3em]">
          © {year} 千年硯韻 · Qian-Nian Yan-Yun. All rights reserved.
        </p>
        <p className="font-display italic text-[11px] tracking-[0.2em]">
          Crafted with restraint · Built in the spirit of the Song.
        </p>
        <p className="font-han text-[11px] tracking-[0.3em]">
          一方 · 一墨 · 一念
        </p>
      </div>
    </footer>
  );
}

function QrArt({ seed = 1 }: { seed?: number }) {
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < 13; y++) {
    for (let x = 0; x < 13; x++) {
      const v = ((x + 1) * (y + 1) * seed * 31) % 7;
      if (v < 3) cells.push({ x, y });
    }
  }
  return (
    <svg viewBox="0 0 13 13" className="w-full h-full p-2">
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width="1" height="1" fill="currentColor" opacity="0.7" />
      ))}
      {/* finder patterns */}
      {[
        [0, 0], [0, 10], [10, 0],
      ].map(([fx, fy], i) => (
        <g key={i}>
          <rect x={fx} y={fy} width="3" height="3" fill="none" stroke="currentColor" strokeWidth="0.4" />
          <rect x={fx + 1} y={fy + 1} width="1" height="1" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
