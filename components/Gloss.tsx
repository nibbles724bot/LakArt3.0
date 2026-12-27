"use client";

import { useEffect, useId, useRef, useState } from "react";
import { glossary, type Term } from "@/lib/glossary";
import { withBase } from "@/lib/path";

const byWord = new Map(glossary.flatMap((g) => [g.t, ...(g.alias ?? [])].map((w) => [w, g] as const)));
const pattern = new RegExp(`(${[...byWord.keys()].filter((w) => w.length > 1).sort((a, b) => b.length - a.length).join("|")})`);

/** 把一段文字裡的術語變成可點的解釋；每個詞只標第一次，skip 用來略過正在介紹的那個詞。 */
export default function Gloss({ children, skip = "" }: { children: string; skip?: string }) {
  const seen = new Set<Term>();
  return (
    <>
      {children.split(pattern).map((part, i) => {
        const term = i % 2 ? byWord.get(part) : undefined;
        if (!term || seen.has(term) || skip.includes(term.t)) return part;
        seen.add(term);
        return <TermButton key={i} word={part} term={term} />;
      })}
    </>
  );
}

function TermButton({ word, term }: { word: string; term: Term }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    const el = card.current;
    if (!open || !el || !button.current) return;
    el.showPopover?.();
    const r = button.current.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = el;
    el.style.left = `${Math.max(12, Math.min(r.left, window.innerWidth - w - 12))}px`;
    el.style.top = `${r.bottom + h + 16 > window.innerHeight ? Math.max(12, r.top - h - 8) : r.bottom + 8}px`;
    const close = () => setOpen(false);
    const onToggle = (e: Event) => (e as ToggleEvent).newState === "closed" && close();
    el.addEventListener("toggle", onToggle);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      el.removeEventListener("toggle", onToggle);
      window.removeEventListener("scroll", close);
    };
  }, [open]);

  return (
    <>
      {/* 不用 <button>：它是獨立方塊，會讓標點跑到行首 */}
      <span
        ref={button}
        role="button"
        tabIndex={0}
        className="term"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {word}
      </span>
      {open && (
        <span ref={card} id={id} popover="auto" role="note" className="term-card">
          <strong className="mb-1 block text-lead font-medium">{term.t}</strong>
          <span className="block">{term.def}</span>
          <a href={withBase(`/learn#${term.to}`)} onClick={() => setOpen(false)} className="mt-1 inline-flex min-h-[44px] items-center text-[var(--accent-text)] underline underline-offset-4">
            看圖解
          </a>
        </span>
      )}
    </>
  );
}
