"use client";

import { useEffect, useState } from "react";

const KEY = "lakarts-depth";

export default function DepthToggle() {
  const [deep, setDeep] = useState(false);

  const choose = (next: boolean) => {
    setDeep(next);
    try { localStorage.setItem(KEY, next ? "1" : ""); } catch {}
    document.querySelectorAll<HTMLDetailsElement>("details[data-expert]").forEach((d) => {
      d.open = next;
    });
  };

  // 記住上次的選擇
  useEffect(() => {
    try { if (localStorage.getItem(KEY)) choose(true); } catch {}
  }, []);

  return (
    <div role="group" aria-label="閱讀深度" className="inline-flex border border-[var(--rule-strong)] font-han text-[15px]">
      {[
        { v: false, t: "我是新手" },
        { v: true, t: "我懂一些" },
      ].map((o) => (
        <button
          key={o.t}
          type="button"
          aria-pressed={deep === o.v}
          onClick={() => choose(o.v)}
          className={`min-h-[44px] whitespace-nowrap px-6 transition-colors ${
            deep === o.v ? "bg-cinnabar text-paper" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
          }`}
        >
          {o.t}
        </button>
      ))}
    </div>
  );
}
