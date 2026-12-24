"use client";

import { withBase } from "@/lib/path";
import { useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/learn", zh: "硯學", en: "Learn" },
  { href: "/#about", zh: "藏家", en: "Collector" },
  { href: "/#collection", zh: "館藏", en: "Collection" },
  { href: "/#gallery", zh: "影像", en: "Gallery" },
  { href: "/#recognition", zh: "履歷", en: "Record" },
  { href: "/#consultation", zh: "交流", en: "Consult" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  return (
    <nav
      className={[
        "fixed inset-x-0 top-0 z-[80] transition-all duration-500 isolate",
        scrolled
          ? "bg-[var(--bg)] border-b border-[var(--rule-strong)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
          : "bg-gradient-to-b from-[var(--bg)]/85 to-[var(--bg)]/0 backdrop-blur-md",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1640px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href={withBase("/")} className="group">
          <Logo size={42} />
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={withBase(l.href)}
                className="group flex flex-col items-center gap-0.5 text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
              >
                <span className="font-han text-[14px] tracking-[0.4em]">{l.zh}</span>
                <span className="font-display italic text-[9px] tracking-[0.18em] opacity-60">
                  {l.en}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={withBase("/#consultation")}
            className="hidden md:inline-flex items-center text-[12px] font-han tracking-[0.4em] text-[var(--fg-muted)] hover:text-[var(--accent)] transition"
          >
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
                  href={withBase(l.href)}
                  className="flex items-baseline justify-between text-[var(--fg)]"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-han text-[16px] tracking-[0.4em]">{l.zh}</span>
                  <span className="font-display italic text-[12px] tracking-[0.2em] text-[var(--fg-muted)]">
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
