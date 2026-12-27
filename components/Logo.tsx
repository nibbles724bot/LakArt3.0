"use client";

import { withBase } from "@/lib/path";
import Image from "next/image";

export default function Logo({
  size = 40,
  withWordmark = true,
  variant = "horizontal",
}: {
  size?: number;
  withWordmark?: boolean;
  variant?: "horizontal" | "stacked" | "mark-only";
}) {
  const mark = (
    <span
      className="relative shrink-0 grid place-items-center rounded-full overflow-hidden ring-1 ring-[var(--rule-strong)] shadow-[0_8px_22px_-10px_rgba(139,44,32,0.55)]"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <Image
        src={withBase("/logo-192.png")}
        alt=""
        width={size * 2}
        height={size * 2}
        className="h-full w-full object-contain"
        priority
      />
    </span>
  );

  if (variant === "mark-only") return mark;

  if (variant === "stacked") {
    return (
      <div className="flex flex-col items-center gap-3">
        {mark}
        <div className="text-center leading-tight">
          <p className="font-semi text-title tracking-[0.1em] text-[var(--fg)]">
            樂觀堂
          </p>
          <p className="font-display italic text-label tracking-[0.04em] text-[var(--fg-muted)] mt-1" lang="en">
            Lak Arts · Studio of the Inkstone Archive
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {mark}
      {withWordmark && (
        <span className="font-display italic text-copy tracking-[0.04em] text-[var(--fg)] leading-none whitespace-nowrap" lang="en">
          Lak Arts
        </span>
      )}
    </div>
  );
}
