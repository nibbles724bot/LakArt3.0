"use client";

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
      className="relative shrink-0 grid place-items-center rounded-full overflow-hidden ring-1 ring-[var(--rule-strong)]/40 shadow-[0_8px_22px_-10px_rgba(139,44,32,0.55)]"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <Image
        src="/lak-arts-logo.png"
        alt="Lak Arts 樂觀堂"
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
          <p className="font-semi text-[20px] tracking-[0.3em] text-[var(--fg)]">
            樂觀堂
          </p>
          <p className="font-display italic text-[11px] tracking-[0.25em] text-[var(--fg-muted)] mt-1">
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
        <div className="flex flex-col leading-tight">
          <span className="font-semi text-[18px] tracking-[0.3em] text-[var(--fg)] flex items-baseline gap-3">
            樂觀堂
            <span className="text-[var(--fg-muted)] font-display italic tracking-[0.2em] text-[11px]">
              Lak Arts
            </span>
          </span>
          <span className="font-display italic text-[10px] tracking-[0.22em] text-[var(--fg-muted)] mt-1">
            千年硯韻 · Yan-Yun Digital Museum
          </span>
        </div>
      )}
    </div>
  );
}
