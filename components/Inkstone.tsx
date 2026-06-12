"use client";

/**
 * SVG illustration of an inkstone — used in lieu of photography so the scaffold
 * is self-contained. Each instance is parameterized by hue and "form" so the
 * featured collection cards each render a distinct piece.
 */
type Form = "oval" | "rect" | "moon" | "leaf" | "round" | "tablet";

export function InkstoneArt({
  hue = "#1a1410",
  form = "oval",
  className = "",
  showInk = true,
}: {
  hue?: string;
  form?: Form;
  className?: string;
  showInk?: boolean;
}) {
  const id = `${form}-${hue.replace("#", "")}`;
  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id={`stone-${id}`} cx="50%" cy="35%" r="80%">
          <stop offset="0%" stopColor={lighten(hue, 0.16)} />
          <stop offset="55%" stopColor={hue} />
          <stop offset="100%" stopColor={darken(hue, 0.35)} />
        </radialGradient>
        <radialGradient id={`well-${id}`} cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor={darken(hue, 0.55)} />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id={`sheen-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id={`carve-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" />
          <feOffset dx="0" dy="2" />
          <feComponentTransfer><feFuncA type="linear" slope="0.7" /></feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Drop shadow */}
      <ellipse cx="200" cy="245" rx="160" ry="14" fill="rgba(0,0,0,0.55)" />

      <g filter={`url(#carve-${id})`}>
        {form === "oval" && <OvalForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
        {form === "rect" && <RectForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
        {form === "moon" && <MoonForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
        {form === "leaf" && <LeafForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
        {form === "round" && <RoundForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
        {form === "tablet" && <TabletForm gradId={`stone-${id}`} wellId={`well-${id}`} sheenId={`sheen-${id}`} />}
      </g>

      {showInk && (
        <g opacity="0.85">
          <ellipse cx="200" cy="120" rx="40" ry="14" fill="rgba(0,0,0,0.55)" />
        </g>
      )}

      {/* Surface grain */}
      <rect
        x="0"
        y="0"
        width="400"
        height="280"
        fill={`url(#stone-${id})`}
        filter={`url(#grain-${id})`}
        opacity="0.25"
        style={{ mixBlendMode: "overlay" }}
      />
    </svg>
  );
}

function OvalForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <ellipse cx="200" cy="140" rx="170" ry="100" fill={`url(#${gradId})`} />
      <ellipse cx="200" cy="135" rx="155" ry="88" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <ellipse cx="200" cy="130" rx="80" ry="38" fill={`url(#${wellId})`} />
      <ellipse cx="200" cy="128" rx="78" ry="36" fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="1" />
      <ellipse cx="180" cy="100" rx="100" ry="40" fill={`url(#${sheenId})`} opacity="0.45" />
      {/* Stone eyes */}
      <circle cx="120" cy="180" r="3" fill="#d4b583" opacity="0.7" />
      <circle cx="280" cy="180" r="2.5" fill="#d4b583" opacity="0.6" />
      <circle cx="155" cy="200" r="2" fill="#b89968" opacity="0.5" />
    </>
  );
}

function RectForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <rect x="40" y="50" width="320" height="180" rx="6" fill={`url(#${gradId})`} />
      <rect x="48" y="58" width="304" height="164" rx="3" fill="none" stroke="rgba(255,255,255,0.05)" />
      <path d="M 110 100 L 290 100 Q 320 100 310 130 L 310 170 Q 290 200 260 200 L 140 200 Q 110 200 100 170 L 100 130 Q 100 100 110 100 Z"
        fill={`url(#${wellId})`} />
      <path d="M 60 70 L 200 70 L 280 110 L 60 110 Z" fill={`url(#${sheenId})`} opacity="0.4" />
      {/* Carved border line */}
      <rect x="55" y="65" width="290" height="150" fill="none" stroke="rgba(184,153,104,0.2)" strokeWidth="0.5" />
    </>
  );
}

function MoonForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <path d="M 80 140 Q 80 40 200 40 Q 320 40 320 140 Q 320 240 200 240 Q 80 240 80 140 Z"
        fill={`url(#${gradId})`} />
      <ellipse cx="200" cy="120" rx="60" ry="50" fill={`url(#${wellId})`} />
      <path d="M 100 90 Q 200 70 300 100 L 300 130 Q 200 110 100 130 Z" fill={`url(#${sheenId})`} opacity="0.45" />
      <path d="M 200 200 Q 200 215 215 215" fill="none" stroke="rgba(184,153,104,0.4)" strokeWidth="0.5" />
    </>
  );
}

function LeafForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <path d="M 60 140 Q 60 50 200 40 Q 340 50 340 140 Q 340 220 200 240 Q 60 220 60 140 Z"
        fill={`url(#${gradId})`} />
      {/* Leaf vein */}
      <path d="M 200 50 L 200 230" stroke="rgba(184,153,104,0.18)" strokeWidth="0.6" />
      <path d="M 200 90 Q 240 100 280 110" stroke="rgba(184,153,104,0.12)" strokeWidth="0.5" fill="none" />
      <path d="M 200 90 Q 160 100 120 110" stroke="rgba(184,153,104,0.12)" strokeWidth="0.5" fill="none" />
      <path d="M 200 140 Q 250 150 300 165" stroke="rgba(184,153,104,0.12)" strokeWidth="0.5" fill="none" />
      <path d="M 200 140 Q 150 150 100 165" stroke="rgba(184,153,104,0.12)" strokeWidth="0.5" fill="none" />
      <ellipse cx="200" cy="135" rx="55" ry="28" fill={`url(#${wellId})`} />
      <path d="M 80 70 Q 200 50 320 80 L 320 100 Q 200 80 80 100 Z" fill={`url(#${sheenId})`} opacity="0.4" />
    </>
  );
}

function RoundForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <circle cx="200" cy="140" r="100" fill={`url(#${gradId})`} />
      <circle cx="200" cy="140" r="95" fill="none" stroke="rgba(255,255,255,0.05)" />
      <circle cx="200" cy="140" r="48" fill={`url(#${wellId})`} />
      <circle cx="200" cy="140" r="48" fill="none" stroke="rgba(0,0,0,0.5)" />
      <path d="M 130 90 Q 200 70 270 95 L 270 110 Q 200 90 130 110 Z" fill={`url(#${sheenId})`} opacity="0.45" />
      {/* Inscription dots */}
      <circle cx="200" cy="220" r="1.6" fill="#b89968" opacity="0.7" />
      <circle cx="190" cy="225" r="1.4" fill="#b89968" opacity="0.5" />
      <circle cx="210" cy="225" r="1.4" fill="#b89968" opacity="0.5" />
    </>
  );
}

function TabletForm({ gradId, wellId, sheenId }: { gradId: string; wellId: string; sheenId: string }) {
  return (
    <>
      <path d="M 60 70 L 340 70 L 340 220 Q 340 230 330 230 L 70 230 Q 60 230 60 220 Z"
        fill={`url(#${gradId})`} />
      <rect x="100" y="100" width="200" height="100" rx="20" fill={`url(#${wellId})`} />
      {/* Top moon-shaped pool */}
      <path d="M 130 110 Q 200 95 270 110 L 270 135 Q 200 125 130 135 Z"
        fill={`url(#${wellId})`} stroke="rgba(0,0,0,0.6)" strokeWidth="0.5" />
      <path d="M 80 80 L 320 80 L 320 95 L 80 95 Z" fill={`url(#${sheenId})`} opacity="0.4" />
      {/* Bottom carved seal area */}
      <rect x="170" y="208" width="60" height="14" rx="1" fill="rgba(139,44,32,0.15)" stroke="rgba(139,44,32,0.4)" strokeWidth="0.6" />
    </>
  );
}

function lighten(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${clamp(r + 255 * amt)}, ${clamp(g + 255 * amt)}, ${clamp(b + 255 * amt)})`;
}
function darken(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${clamp(r - 255 * amt)}, ${clamp(g - 255 * amt)}, ${clamp(b - 255 * amt)})`;
}
function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function clamp(v: number) { return Math.max(0, Math.min(255, Math.round(v))); }

export const formForIndex = (i: number): Form => {
  const forms: Form[] = ["oval", "rect", "moon", "leaf", "round", "tablet"];
  return forms[i % forms.length];
};
