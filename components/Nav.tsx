"use client";

import { EMAIL, withBase } from "@/lib/path";
import { useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/learn", zh: "硯學", en: "Learn" },
  { href: "/#about", zh: "藏家", en: "Collector" },
  { href: "/#collection", zh: "館藏", en: "Collection" },
  { href: "/#gallery", zh: "影像", en: "Gallery" },
  { href: "/#recognition", zh: "履歷", en: "Record" },
  ...(EMAIL ? [{ href: "/#consultation", zh: "交流", en: "Consult" }] : []),
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-[80] transition-all duration-500 isolate",
        scrolled
          ? "bg-[var(--bg)] border-b border-[var(--rule-strong)] shadow-[0_10px_30px_-20px_rgba(28,36,34,0.5)]"
          : open ? "bg-[var(--bg)]" : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1640px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href={withBase("/")} aria-label="Lak Arts 首頁" className="inline-flex min-h-[44px] items-center">
          <Logo size={42} />
        </a>

        <nav aria-label="主選單" className="hidden lg:block"><ul className="flex items-center gap-[28px] whitespace-nowrap">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={withBase(l.href)}
                className="flex min-h-[44px] items-center px-1 text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                <span className="font-han text-copy">{l.zh}</span>
              </a>
            </li>
          ))}
        </ul></nav>

        <div className="flex items-center gap-3">
          {EMAIL && <a
            href={withBase("/#consultation")}
            className="hidden md:inline-flex whitespace-nowrap min-h-[44px] items-center text-meta font-han tracking-[0.1em] text-[var(--fg-muted)] hover:text-[var(--accent-text)] transition"
          >
            預約交流
          </a>}
          <ThemeToggle />
          <button
            className="lg:hidden h-11 w-11 grid place-items-center border border-[var(--rule)]"
            onClick={() => setOpen((v) => !v)}
            type="button"
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
            aria-controls="mobile-menu"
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
        <nav id="mobile-menu" aria-label="主選單" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--rule)] bg-[var(--bg)]">
          <ul className="flex flex-col px-6 py-3 divide-y divide-[var(--rule)]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={withBase(l.href)}
                  className="flex min-h-[52px] items-center justify-between text-[var(--fg)]"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-han text-copy tracking-[0.1em]">{l.zh}</span>
                  <span className="font-display italic text-label tracking-[0.04em] text-[var(--fg-muted)]" lang="en">
                    {l.en}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
