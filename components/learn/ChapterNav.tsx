"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/learn";

/** 章節目錄：桌機固定在左側，手機是頁首下方的收合列；兩者都會標出目前讀到哪裡。 */
export default function ChapterNav() {
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let now = "";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) now = c.id;
      }
      setActive(now);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const at = chapters.findIndex((c) => c.id === active);
  const items = (after?: () => void) =>
    chapters.map((c) => (
      <li key={c.id}>
        <a
          href={`#${c.id}`}
          onClick={after}
          aria-current={active === c.id ? "location" : undefined}
          className="flex min-h-[44px] items-center border-l-2 border-transparent pl-4 transition-colors hover:text-[var(--gold)] aria-[current]:border-[var(--accent)] aria-[current]:text-[var(--fg)]"
        >
          {c.zh}
        </a>
      </li>
    ));

  return (
    <>
      <nav aria-label="本頁目錄" className="hidden lg:block">
        <ol className="sticky top-28 font-han text-[15px] text-[var(--fg-muted)]">{items()}</ol>
      </nav>
      <nav aria-label="本頁目錄" className="sticky top-16 z-30 -mx-6 mb-10 border-y border-[var(--rule-strong)] bg-[var(--bg)] md:top-20 md:-mx-10 lg:hidden">
        <details ref={menu} className="group font-han text-[16px]">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-6 md:px-10 [&::-webkit-details-marker]:hidden">
            <span>{at < 0 ? "本頁目錄" : `${at + 1}／${chapters.length}　${chapters[at].zh}`}</span>
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className="transition-transform group-open:rotate-180">
              <path d="M1 1l6 6 6-6" />
            </svg>
          </summary>
          <ol className="grid max-h-[60vh] grid-cols-2 overflow-y-auto border-t border-[var(--rule)] px-2 pb-3 text-[var(--fg-muted)] md:px-6">
            {items(() => menu.current?.removeAttribute("open"))}
          </ol>
        </details>
      </nav>
    </>
  );
}
