"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", zh: "藏家", en: "Collector" },
  { href: "#collection", zh: "館藏", en: "Collection" },
  { href: "#essay", zh: "硯學", en: "Essay" },
  { href: "#gallery", zh: "影像", en: "Gallery" },
  { href: "#recognition", zh: "履歷", en: "Record" },
  { href: "#consultation", zh: "交流", en: "Consult" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--rule)]"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="seal text-[10px] w-9 h-9">硯</div>
          <div className="flex flex-col leading-tight">
            <span className="font-han text-[13px] tracking-[0.4em] text-[var(--fg)]">
              千年硯韻
            </span>
            <span className="font-display italic text-[10px] tracking-[0.25em] text-[var(--fg-muted)]">
              Qian-Nian Yan-Yun · Est. since the brush
            </span>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex flex-col items-center gap-0.5 text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                <span className="font-han text-[12px] tracking-[0.4em]">{l.zh}</span>
                <span className="font-display italic text-[9px] tracking-[0.18em] opacity-60">
                  {l.en}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#consultation"
            className="hidden md:inline-flex items-center gap-2 text-[11px] font-han tracking-[0.4em] text-[var(--fg-muted)] hover:text-[var(--accent)] transition"
          >
            <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full" />
            預約交流
          </a>
          <ThemeToggle />
          <button
            className="lg:hidden h-10 w-10 grid place-items-center border border-[var(--rule)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-4 bg-current transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`block h-px w-4 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-px w-4 bg-current transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-md">
          <ul className="flex flex-col px-6 py-6 gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex items-baseline justify-between text-[var(--fg)]"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-han text-[14px] tracking-[0.4em]">{l.zh}</span>
                  <span className="font-display italic text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">
                    {l.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
