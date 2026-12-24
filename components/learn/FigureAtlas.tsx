"use client";

import { useState } from "react";
import { figures } from "@/lib/learn";
import Expert from "./Expert";
import FigureSwatch from "./FigureSwatch";

const families = ["全部", "端硯", "歙硯", "洮河硯", "澄泥硯"] as const;

export default function FigureAtlas() {
  const [family, setFamily] = useState<(typeof families)[number]>("全部");
  return (
    <>
      <div role="group" aria-label="依硯種篩選" className="flex flex-wrap gap-2">
        {families.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={family === f}
            onClick={() => setFamily(f)}
            className={`min-h-[44px] border px-4 font-han text-[15px] transition-colors ${
              family === f ? "border-cinnabar bg-cinnabar text-paper" : "border-[var(--rule)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {figures.map((f) => (
          <li key={f.id} hidden={family !== "全部" && f.family !== family}>
            <FigureSwatch id={f.id} name={f.name} />
            <h3 className="mt-4 flex items-baseline justify-between font-han text-[21px]">
              {f.name}
              <span className="text-[14px] text-[var(--fg-muted)]">{f.family}</span>
            </h3>
            <p className="learn-p mt-2">{f.look}</p>
            <Expert>{f.expert}</Expert>
          </li>
        ))}
      </ul>
    </>
  );
}
