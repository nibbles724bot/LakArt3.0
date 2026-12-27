"use client";

import { useEffect, useRef } from "react";

/** 彈窗共用行為：鎖捲動、焦點留在窗內、Esc 關閉、左右鍵切換、關閉後焦點回到原處。 */
export function useDialog(open: boolean, { onClose, onPrev, onNext }: { onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onClose, onPrev, onNext });
  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext };
  });

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      const h = handlers.current;
      if (e.key === "Escape" && !document.querySelector(":popover-open")) h.onClose();
      if (e.key === "ArrowRight") h.onNext();
      if (e.key === "ArrowLeft") h.onPrev();
      if (e.key === "Tab" && ref.current) {
        const items = [...ref.current.querySelectorAll<HTMLElement>("button, a[href], [role=button]")];
        const first = items[0];
        const last = items[items.length - 1];
        const at = document.activeElement;
        if (!ref.current.contains(at) || (e.shiftKey ? at === first || at === ref.current : at === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  return ref;
}
