"use client";

import Gloss from "../Gloss";
import { useState } from "react";
import { parts } from "@/lib/learn";
import Expert from "./Expert";

type Pin = [id: string, x: number, y: number];

export default function Anatomy() {
  const [active, setActive] = useState(parts[0].id);
  const on = (id: string) => active === id;
  const line = (id: string) => ({
    stroke: on(id) ? "#D4B583" : "rgba(245,239,228,0.28)",
    strokeWidth: on(id) ? 2.5 : 1,
  });
  const part = parts.find((p) => p.id === active)!;

  const topPins: Pin[] = [["e", 150, 52], ["chi", 150, 104], ["tang", 150, 232], ["chun", 58, 200], ["ce", 262, 280]];
  const sidePins: Pin[] = [["bei", 520, 222], ["tang", 590, 152], ["chi", 414, 178]];
  const renderPins = (pins: Pin[]) =>
    pins.map(([id, x, y]) => (
      <g key={id} onClick={() => setActive(id)} className="cursor-pointer">
        <circle cx={x} cy={y} r="24" fill="transparent" />
        <circle cx={x} cy={y} r="14" fill={on(id) ? "#D4B583" : "#0E0B08"} stroke="#B89968" />
        <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fill={on(id) ? "#0E0B08" : "#F5EFE4"}>
          {parts.find((p) => p.id === id)!.n}
        </text>
      </g>
    ));

  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">
      <div className="border border-[var(--rule)] stage p-4 md:p-6 grid items-center gap-8 sm:grid-cols-[2fr_3fr]">
        <figure>
        <svg viewBox="30 14 262 330" className="mx-auto w-full max-w-[300px]" role="img" aria-label="硯台俯視圖，標出硯堂、硯池、硯額、硯邊、硯側">
          {/* 俯視 */}
          <rect x="40" y="24" width="220" height="310" rx="8" fill="#4d333b" {...line("ce")} />
          <rect x="52" y="36" width="196" height="286" rx="5" fill="#5a3d46" {...line("chun")} />
          <rect x="66" y="40" width="168" height="26" rx="3" fill="#6a4a54" {...line("e")} />
          <path d="M66 82 Q150 66 234 82 L234 118 Q150 138 66 118 Z" fill="#0c0909" {...line("chi")} />
          <path d="M66 126 Q150 146 234 126 L234 296 Q234 308 222 308 L78 308 Q66 308 66 296 Z" fill="#7b5963" {...line("tang")} />
          {renderPins(topPins)}
        </svg>
        <figcaption className="mt-2 text-center font-han text-label text-[var(--fg)]">從上面看</figcaption>
        </figure>
        <figure>
        <svg viewBox="312 112 406 160" className="w-full" role="img" aria-label="硯台剖面圖，標出硯堂的斜坡、硯池與挖空的硯背">
          <path
            d="M330 130 L362 130 L372 190 Q400 204 452 186 L670 140 L676 130 L700 130 L700 262 L676 262 L664 214 L380 236 L372 262 L330 262 Z"
            fill="#5a3d46" stroke="rgba(245,239,228,0.28)"
          />
          <path d="M372 186 Q400 204 452 186 L462 183 L371 183 Z" fill="#000" />
          <path d="M372 190 Q400 204 452 186" fill="none" {...line("chi")} />
          <path d="M452 186 L670 140" fill="none" {...line("tang")} />
          <path d="M330 130 L362 130 M676 130 L700 130" fill="none" {...line("chun")} />
          <path d="M330 130 L330 262 M700 130 L700 262" fill="none" {...line("ce")} />
          <path d="M676 262 L664 214 L380 236 L372 262" fill="none" {...line("bei")} />
          <line x1="310" y1="263" x2="722" y2="263" stroke="#5E4A26" />
          {renderPins(sidePins)}
        </svg>
        <figcaption className="mt-2 text-center font-han text-label text-[var(--fg)]">從側面切開看</figcaption>
        </figure>
      </div>

      <div>
        <div role="group" aria-label="選擇部位" className="grid grid-cols-3 gap-px border border-[var(--rule)] bg-[var(--rule)]">
          {parts.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={on(p.id)}
              onClick={() => setActive(p.id)}
              className={`min-h-[48px] font-han text-copy transition-colors ${
                on(p.id) ? "bg-cinnabar text-paper" : "bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {p.n} {p.name}
            </button>
          ))}
        </div>
        {/* 全部輸出於 HTML，只顯示選中的一項，搜尋引擎與展開鈕都能作用 */}
        <div aria-live="polite" className="mt-6">
          {parts.map((p) => (
            <div key={p.id} hidden={p.id !== part.id}>
              <h3 className="font-han text-head">
                {p.name}
                {p.alias && <span className="ml-3 text-label text-[var(--fg-muted)]">又叫{p.alias}</span>}
              </h3>
              <p className="learn-p mt-3">{p.plain}</p>
              <Expert><Gloss skip={p.name}>{p.expert}</Gloss></Expert>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
