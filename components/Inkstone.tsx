"use client";

/**
 * High-fidelity SVG inkstone illustrations.
 *
 * Each form renders the stone with a layered approach so the result reads as
 * a real carved object rather than a coloured shape:
 *   1. cast shadow on the desk
 *   2. stone body with multi-stop radial gradient (key + fill + ambient)
 *   3. fine grain noise (turbulence) blended over the body
 *   4. carved double-line border
 *   5. well — recessed depression with rim highlight + drop shadow ring
 *   6. ink puddle with glossy specular
 *   7. carved decorative motifs (cloud / banana-leaf)
 *   8. scattered stone-eyes 石眼 with golden halo
 *   9. tiny side inscription
 *  10. top-edge bevel + ambient specular
 */
type Form = "oval" | "rect" | "moon" | "leaf" | "round" | "tablet";
export type Marking =
  | "golden-star"
  | "banana-leaf"
  | "green-ripple"
  | "eel-yellow"
  | "brow-stripe"
  | "fish-brain"
  | "red-silk";

/** 各形制的著地位置，影子要貼著石底 */
const grounds: Record<Form, { y: number; rx: number }> = {
  oval: { y: 294, rx: 130 },
  rect: { y: 283, rx: 192 },
  moon: { y: 294, rx: 125 },
  leaf: { y: 303, rx: 135 },
  round: { y: 300, rx: 80 },
  tablet: { y: 281, rx: 182 },
};

export function InkstoneArt({
  hue = "#1a1410",
  form = "oval",
  className = "",
  showInk = true,
  detail = "high",
  marking,
  inscription = "素心藏",
}: {
  hue?: string;
  form?: Form;
  className?: string;
  showInk?: boolean;
  detail?: "high" | "medium";
  marking?: Marking;
  inscription?: string;
}) {
  const id = `${form}-${marking ?? "plain"}-${hue.replace("#", "")}`;
  // 石眼只見於端硯；歙、洮河、澄泥一律不畫
  const noEyes = !!marking && marking !== "banana-leaf" && marking !== "fish-brain";
  const ground = grounds[form];
  const hl = lighten(hue, 0.2);
  const md = lighten(hue, 0.06);
  const sd = darken(hue, 0.16);
  const wellTop = darken(hue, 0.6);
  const wellBottom = "#000";

  return (
    <svg
      viewBox="0 0 480 360"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* stone body — three-light radial */}
        <radialGradient id={`body-${id}`} cx="32%" cy="22%" r="95%">
          <stop offset="0%" stopColor={hl} />
          <stop offset="25%" stopColor={md} />
          <stop offset="65%" stopColor={hue} />
          <stop offset="100%" stopColor={sd} />
        </radialGradient>

        {/* Top-edge bevel (light catches the lip) */}
        <linearGradient id={`bevel-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,240,210,0.45)" />
          <stop offset="18%" stopColor="rgba(255,240,210,0.05)" />
          <stop offset="80%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
        </linearGradient>

        {/* Well — deep depression */}
        <radialGradient id={`well-${id}`} cx="50%" cy="35%" r="80%">
          <stop offset="0%" stopColor={wellTop} stopOpacity="0.6" />
          <stop offset="55%" stopColor={wellBottom} stopOpacity="0.95" />
          <stop offset="100%" stopColor={wellBottom} />
        </radialGradient>

        {/* Ink puddle gloss */}
        <linearGradient id={`gloss-${id}`} x1="0%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        {/* Specular sweep across stone */}
        <linearGradient id={`spec-${id}`} x1="0%" y1="0%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="rgba(255,240,210,0.20)" />
          <stop offset="35%" stopColor="rgba(255,240,210,0.05)" />
          <stop offset="100%" stopColor="rgba(255,240,210,0)" />
        </linearGradient>

        {/* Stone grain — fine turbulent noise */}
        <filter id={`grain-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="2.4"
            numOctaves="3"
            seed={hue.charCodeAt(2) || 7}
          />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>

        {/* Coarse vein lines */}
        <filter id={`vein-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.018 0.06"
            numOctaves="2"
            seed={(hue.charCodeAt(3) || 11) + 3}
          />
          <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 0.78  0 0 0 0 0.55  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>

        {/* Soft cast shadow */}
        <filter id={`drop-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>

        {/* Carved line — slight chisel emboss */}
        <filter id={`carve-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>

      {/* Cast shadow on desk */}
      <ellipse cx="240" cy={ground.y} rx={ground.rx} ry="12" fill="rgba(28,36,34,0.42)" filter={`url(#drop-${id})`} />
      <ellipse cx="240" cy={ground.y} rx={ground.rx * 0.82} ry="7" fill="rgba(28,36,34,0.28)" />

      {/* Render the right form */}
      {form === "oval" && <OvalForm id={id} detail={detail} skipEyes={noEyes} />}
      {form === "rect" && <RectForm id={id} detail={detail} skipEyes={noEyes} />}
      {form === "moon" && <MoonForm id={id} detail={detail} skipEyes={noEyes} />}
      {form === "leaf" && <LeafForm id={id} detail={detail} skipEyes={noEyes} />}
      {form === "round" && <RoundForm id={id} detail={detail} skipEyes={noEyes} />}
      {form === "tablet" && <TabletForm id={id} detail={detail} skipEyes={noEyes} />}

      {/* Stone-specific surface markings */}
      {marking && <Markings marking={marking} />}

      {/* Side inscription — carved characters */}
      {detail === "high" && (
        <g opacity="0.45">
          <text
            x="430"
            y={inscription.length > 3 ? 165 : 195}
            fill="rgba(255,240,210,0.6)"
            fontFamily="serif"
            fontSize="7"
            letterSpacing="2"
            transform="rotate(90, 430, 190)"
          >
            {inscription}
          </text>
        </g>
      )}
    </svg>
  );
}

/* ---------- forms ---------- */

type FormProps = { id: string; detail: "high" | "medium"; skipEyes?: boolean };

function OvalForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      {/* body */}
      <ellipse cx="240" cy="180" rx="195" ry="118" fill={`url(#body-${id})`} />
      {/* fine grain layered over body */}
      <ellipse cx="240" cy="180" rx="195" ry="118" filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.6" />
      {/* coarse veins */}
      {detail === "high" && (
        <ellipse cx="240" cy="180" rx="195" ry="118" filter={`url(#vein-${id})`} fill="white" style={{ mixBlendMode: "soft-light" } as any} opacity="0.4" />
      )}
      {/* top bevel highlight */}
      <ellipse cx="240" cy="180" rx="195" ry="118" fill={`url(#bevel-${id})`} />
      {/* specular sweep */}
      <ellipse cx="240" cy="180" rx="195" ry="118" fill={`url(#spec-${id})`} />

      {/* carved double border */}
      <ellipse cx="240" cy="180" rx="180" ry="104" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="0.6" filter={`url(#carve-${id})`} />
      <ellipse cx="240" cy="180" rx="176" ry="100" fill="none" stroke="rgba(255,240,210,0.16)" strokeWidth="0.5" />

      {/* cloud motif top */}
      {detail === "high" && (
        <g opacity="0.55" stroke="rgba(255,240,210,0.4)" strokeWidth="0.7" fill="none" filter={`url(#carve-${id})`}>
          <path d="M 175 110 Q 195 100 215 108 Q 230 96 245 108 Q 260 96 275 108 Q 295 100 305 110" />
          <path d="M 195 116 Q 220 110 240 116 Q 260 110 285 116" opacity="0.6" />
        </g>
      )}
      {/* cloud motif bottom */}
      {detail === "high" && (
        <g opacity="0.55" stroke="rgba(255,240,210,0.35)" strokeWidth="0.7" fill="none" filter={`url(#carve-${id})`}>
          <path d="M 175 250 Q 195 260 215 252 Q 230 264 245 252 Q 260 264 275 252 Q 295 260 305 250" />
          <path d="M 195 244 Q 220 250 240 244 Q 260 250 285 244" opacity="0.6" />
        </g>
      )}

      {/* well outer shadow ring */}
      <ellipse cx="240" cy="172" rx="106" ry="46" fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth="2.2" filter={`url(#carve-${id})`} />
      {/* well */}
      <ellipse cx="240" cy="172" rx="100" ry="42" fill={`url(#well-${id})`} />
      {/* well rim — highlight on upper edge */}
      <path d="M 142 168 Q 240 142 338 168" stroke="rgba(255,240,210,0.5)" strokeWidth="0.8" fill="none" />
      <path d="M 144 174 Q 240 156 336 174" stroke="rgba(0,0,0,0.55)" strokeWidth="0.5" fill="none" />
      {/* well rim — shadow on lower edge */}
      <path d="M 144 178 Q 240 208 336 178" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" fill="none" />
      <path d="M 152 184 Q 240 200 328 184" stroke="rgba(255,240,210,0.18)" strokeWidth="0.5" fill="none" />

      {/* ink puddle */}
      <ellipse cx="240" cy="180" rx="76" ry="26" fill="#000" />
      <ellipse cx="240" cy="180" rx="76" ry="26" fill={`url(#gloss-${id})`} opacity="0.7" />
      <ellipse cx="216" cy="170" rx="32" ry="9" fill="rgba(255,255,255,0.22)" />

      {/* stone-eyes 石眼 */}
      {!skipEyes && <StoneEyes id={id} />}
    </>
  );
}

function RectForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      <rect x="50" y="68" width="380" height="216" rx="10" fill={`url(#body-${id})`} />
      <rect x="50" y="68" width="380" height="216" rx="10" filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.55" />
      <rect x="50" y="68" width="380" height="216" rx="10" fill={`url(#bevel-${id})`} />
      <rect x="50" y="68" width="380" height="216" rx="10" fill={`url(#spec-${id})`} />

      {/* carved frame */}
      <rect x="62" y="80" width="356" height="192" rx="6" fill="none" stroke="rgba(255,240,210,0.18)" strokeWidth="0.5" />
      <rect x="68" y="86" width="344" height="180" rx="4" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="0.4" />

      {/* the well — moon-shape inset */}
      <path d="M 140 130 Q 240 110 340 130 L 340 220 Q 240 240 140 220 Z"
        fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth="2" />
      <path d="M 140 130 Q 240 110 340 130 L 340 220 Q 240 240 140 220 Z"
        fill={`url(#well-${id})`} />
      {/* well rim highlight */}
      <path d="M 145 130 Q 240 113 335 130" stroke="rgba(255,240,210,0.45)" strokeWidth="0.7" fill="none" />
      {/* ink puddle */}
      <path d="M 165 145 Q 240 130 315 145 L 315 200 Q 240 215 165 200 Z" fill="#000" />
      <path d="M 165 145 Q 240 130 315 145 L 315 200 Q 240 215 165 200 Z" fill={`url(#gloss-${id})`} opacity="0.6" />

      {/* corner cloud ornaments */}
      {detail === "high" && (
        <>
          {[
            [85, 100], [395, 100], [85, 252], [395, 252],
          ].map(([cx, cy], i) => (
            <CloudOrnament key={i} cx={cx} cy={cy} flip={i % 2 === 1} />
          ))}
        </>
      )}

      {/* eyes */}
      {!skipEyes && <StoneEyes id={id} variant="rect" />}
    </>
  );
}

function MoonForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      <path
        d="M 80 200 Q 80 70 240 60 Q 400 70 400 200 Q 400 290 240 300 Q 80 290 80 200 Z"
        fill={`url(#body-${id})`}
      />
      <path
        d="M 80 200 Q 80 70 240 60 Q 400 70 400 200 Q 400 290 240 300 Q 80 290 80 200 Z"
        filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.55"
      />
      <path
        d="M 80 200 Q 80 70 240 60 Q 400 70 400 200 Q 400 290 240 300 Q 80 290 80 200 Z"
        fill={`url(#bevel-${id})`}
      />

      {/* moon-pool well at top */}
      <ellipse cx="240" cy="160" rx="80" ry="55" fill={`url(#well-${id})`} />
      <path d="M 162 160 Q 240 124 318 160" stroke="rgba(255,240,210,0.45)" strokeWidth="0.8" fill="none" />
      <path d="M 162 160 Q 240 200 318 160" stroke="rgba(0,0,0,0.6)" strokeWidth="1.2" fill="none" />
      <ellipse cx="240" cy="172" rx="60" ry="32" fill="#000" />
      <ellipse cx="220" cy="158" rx="28" ry="10" fill="rgba(255,255,255,0.25)" />

      {/* lower channel — drainage */}
      <path d="M 200 250 Q 240 235 280 250 L 280 268 Q 240 252 200 268 Z" fill="rgba(0,0,0,0.6)" />

      {/* eyes */}
      {!skipEyes && <StoneEyes id={id} variant="moon" />}
    </>
  );
}

function LeafForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      <path
        d="M 60 180 Q 60 70 240 50 Q 420 70 420 180 Q 420 290 240 310 Q 60 290 60 180 Z"
        fill={`url(#body-${id})`}
      />
      <path
        d="M 60 180 Q 60 70 240 50 Q 420 70 420 180 Q 420 290 240 310 Q 60 290 60 180 Z"
        filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.55"
      />
      <path
        d="M 60 180 Q 60 70 240 50 Q 420 70 420 180 Q 420 290 240 310 Q 60 290 60 180 Z"
        fill={`url(#bevel-${id})`}
      />

      {/* veins — banana leaf */}
      {detail === "high" && (
        <g stroke="rgba(255,240,210,0.18)" strokeWidth="0.5" fill="none">
          <path d="M 240 60 L 240 300" />
          <path d="M 240 100 Q 290 110 350 130" />
          <path d="M 240 100 Q 190 110 130 130" />
          <path d="M 240 160 Q 310 175 380 195" />
          <path d="M 240 160 Q 170 175 100 195" />
          <path d="M 240 220 Q 290 230 340 250" />
          <path d="M 240 220 Q 190 230 140 250" />
        </g>
      )}

      {/* well */}
      <ellipse cx="240" cy="170" rx="78" ry="34" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1.6" />
      <ellipse cx="240" cy="170" rx="76" ry="32" fill={`url(#well-${id})`} />
      <path d="M 166 168 Q 240 138 314 168" stroke="rgba(255,240,210,0.5)" strokeWidth="0.7" fill="none" />
      <ellipse cx="240" cy="174" rx="60" ry="22" fill="#000" />
      <ellipse cx="220" cy="166" rx="26" ry="8" fill="rgba(255,255,255,0.22)" />

      {!skipEyes && <StoneEyes id={id} variant="leaf" />}
    </>
  );
}

function RoundForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      <circle cx="240" cy="180" r="125" fill={`url(#body-${id})`} />
      <circle cx="240" cy="180" r="125" filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.55" />
      <circle cx="240" cy="180" r="125" fill={`url(#bevel-${id})`} />

      <circle cx="240" cy="180" r="115" fill="none" stroke="rgba(255,240,210,0.18)" strokeWidth="0.5" />
      <circle cx="240" cy="180" r="62" fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth="1.6" />
      <circle cx="240" cy="180" r="60" fill={`url(#well-${id})`} />
      <path d="M 180 180 A 60 60 0 0 1 300 180" stroke="rgba(0,0,0,0)" fill="none" />
      <path d="M 184 168 A 56 28 0 0 1 296 168" stroke="rgba(255,240,210,0.45)" strokeWidth="0.7" fill="none" />
      <circle cx="240" cy="180" r="44" fill="#000" />
      <ellipse cx="222" cy="168" rx="20" ry="7" fill="rgba(255,255,255,0.22)" />

      {/* eight-trigram inscription dots around the rim */}
      {detail === "high" &&
        Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
          const x = 240 + Math.cos(a) * 102;
          const y = 180 + Math.sin(a) * 102;
          return <circle key={i} cx={x} cy={y} r="1.2" fill="rgba(184,153,104,0.5)" />;
        })}

      {!skipEyes && <StoneEyes id={id} variant="round" />}
    </>
  );
}

function TabletForm({ id, detail, skipEyes }: FormProps) {
  return (
    <>
      <path
        d="M 60 80 L 420 80 L 420 270 Q 420 282 408 282 L 72 282 Q 60 282 60 270 Z"
        fill={`url(#body-${id})`}
      />
      <path
        d="M 60 80 L 420 80 L 420 270 Q 420 282 408 282 L 72 282 Q 60 282 60 270 Z"
        filter={`url(#grain-${id})`} fill="white" style={{ mixBlendMode: "overlay" } as any} opacity="0.55"
      />
      <path
        d="M 60 80 L 420 80 L 420 270 Q 420 282 408 282 L 72 282 Q 60 282 60 270 Z"
        fill={`url(#bevel-${id})`}
      />

      {/* moon-pool top */}
      <path d="M 130 110 Q 240 92 350 110 L 350 145 Q 240 130 130 145 Z" fill={`url(#well-${id})`} />
      <path d="M 130 110 Q 240 92 350 110" stroke="rgba(255,240,210,0.4)" strokeWidth="0.7" fill="none" />
      <path d="M 130 145 Q 240 130 350 145" stroke="rgba(0,0,0,0.55)" strokeWidth="0.7" fill="none" />
      <path d="M 138 116 Q 240 102 342 116 L 342 138 Q 240 126 138 138 Z" fill="#000" />
      <path d="M 160 113 Q 240 105 320 113" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />

      {/* main pool */}
      <rect x="100" y="160" width="280" height="100" rx="10" fill={`url(#well-${id})`} />
      <rect x="105" y="165" width="270" height="90" rx="8" fill="#000" />
      <ellipse cx="180" cy="190" rx="50" ry="10" fill="rgba(255,255,255,0.18)" />

      {/* seal cartouche */}
      {detail === "high" && (
        <g>
          <rect x="200" y="262" width="80" height="16" rx="1" fill="rgba(139,44,32,0.45)" stroke="rgba(139,44,32,0.7)" strokeWidth="0.6" />
          <text x="240" y="274" fill="rgba(245,239,228,0.85)" fontFamily="serif" fontSize="9" textAnchor="middle" letterSpacing="2">
            硯銘
          </text>
        </g>
      )}

      {!skipEyes && <StoneEyes id={id} variant="tablet" />}
    </>
  );
}

/* ---------- markings: stone-specific surface character ---------- */

function Markings({ marking }: { marking: Marking }) {
  switch (marking) {
    case "golden-star":
      // 金星羅紋 — seven brighter golden specks arranged like a constellation,
      // plus subtle radiating veil-grain lines.
      return (
        <g aria-hidden>
          {[
            { cx: 130, cy: 110, r: 2.6 },
            { cx: 170, cy: 95, r: 2.0 },
            { cx: 210, cy: 105, r: 2.4 },
            { cx: 250, cy: 92, r: 2.2 },
            { cx: 305, cy: 108, r: 2.8 },
            { cx: 355, cy: 122, r: 2.0 },
            { cx: 380, cy: 95, r: 1.7 },
          ].map((s, i) => (
            <g key={i}>
              <circle cx={s.cx} cy={s.cy} r={s.r * 2.6} fill="#f1d27e" opacity="0.16" />
              <circle cx={s.cx} cy={s.cy} r={s.r} fill="#f7dc8a" opacity="0.85" />
              <circle cx={s.cx - s.r * 0.3} cy={s.cy - s.r * 0.3} r={s.r * 0.3} fill="rgba(255,250,220,0.85)" />
            </g>
          ))}
          {/* veil grain — wide soft striations */}
          <g stroke="rgba(245,239,228,0.07)" strokeWidth="0.5" fill="none">
            <path d="M 70 250 Q 240 232 410 250" />
            <path d="M 78 268 Q 240 252 402 268" />
            <path d="M 88 286 Q 240 272 392 286" />
          </g>
        </g>
      );
    case "banana-leaf":
      // 蕉葉白 + 青花 — milky white cloud markings + small green-blue speckle field
      return (
        <g aria-hidden>
          {/* banana-leaf white blooms */}
          <ellipse cx="130" cy="200" rx="30" ry="14" fill="rgba(245,239,228,0.32)" filter="url(#carve-)" />
          <ellipse cx="380" cy="115" rx="22" ry="10" fill="rgba(245,239,228,0.26)" />
          <ellipse cx="365" cy="240" rx="24" ry="11" fill="rgba(245,239,228,0.22)" />
          <ellipse cx="130" cy="200" rx="30" ry="14" fill="none" stroke="rgba(245,239,228,0.18)" strokeWidth="0.4" />
          <ellipse cx="380" cy="115" rx="22" ry="10" fill="none" stroke="rgba(245,239,228,0.14)" strokeWidth="0.4" />
          {/* 青花 — fine blue-green specks */}
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 80 + ((i * 53) % 320);
            const y = 100 + ((i * 91) % 160);
            return (
              <circle key={i} cx={x} cy={y} r={0.8 + (i % 3) * 0.3} fill="rgba(116,158,131,0.5)" />
            );
          })}
        </g>
      );
    case "green-ripple":
      // 綠漪石 — wavy ripple grain, deeper green undertone
      return (
        <g aria-hidden>
          <g stroke="rgba(160,200,170,0.18)" strokeWidth="0.6" fill="none">
            <path d="M 70 110 Q 150 102 240 112 T 410 116" />
            <path d="M 70 130 Q 160 118 240 130 T 410 134" />
            <path d="M 70 240 Q 160 232 240 246 T 410 248" />
            <path d="M 70 260 Q 150 250 240 264 T 410 268" />
          </g>
          {/* highlight crest */}
          <path d="M 80 220 Q 240 200 400 218" stroke="rgba(212,232,200,0.22)" strokeWidth="0.4" fill="none" />
        </g>
      );
    case "eel-yellow":
      // 鱔魚黃 — smooth filtered-clay glaze, no eyes; warm amber glow + soft sheen
      return (
        <g aria-hidden>
          <ellipse cx="240" cy="180" rx="110" ry="80" fill="rgba(212,170,108,0.10)" />
          <ellipse cx="200" cy="140" rx="80" ry="22" fill="rgba(245,220,170,0.18)" />
          <ellipse cx="280" cy="240" rx="60" ry="14" fill="rgba(180,140,80,0.18)" />
        </g>
      );
    case "brow-stripe":
      // 眉子 — fine parallel curving stripes
      return (
        <g aria-hidden stroke="rgba(245,239,228,0.16)" strokeWidth="0.45" fill="none">
          {Array.from({ length: 14 }).map((_, i) => {
            const y = 95 + i * 13;
            const off = (i % 2) * 4;
            return (
              <path key={i} d={`M ${78 + off} ${y} Q 240 ${y - 4} ${402 - off} ${y + 2}`} opacity={0.5 + (i % 3) * 0.1} />
            );
          })}
        </g>
      );
    case "fish-brain":
      // 魚腦凍 — central frost cloud, white cellular pattern
      return (
        <g aria-hidden>
          <ellipse cx="240" cy="180" rx="58" ry="22" fill="rgba(245,239,228,0.18)" />
          <ellipse cx="240" cy="180" rx="46" ry="16" fill="rgba(245,239,228,0.28)" />
          <ellipse cx="240" cy="180" rx="32" ry="11" fill="rgba(255,250,232,0.42)" />
          {/* cellular figure */}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const x = 240 + Math.cos(a) * (16 + (i % 3) * 5);
            const y = 180 + Math.sin(a) * (8 + (i % 2) * 3);
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={3 + (i % 2)}
                ry={1.6}
                fill="none"
                stroke="rgba(255,250,232,0.22)"
                strokeWidth="0.35"
                transform={`rotate(${i * 24} ${x} ${y})`}
              />
            );
          })}
        </g>
      );
    case "red-silk":
      // 紅絲 — 層層環繞的紅色細絲
      return (
        <g aria-hidden stroke="#7a1f14" fill="none" opacity="0.75">
          {Array.from({ length: 7 }).map((_, i) => (
            <ellipse key={i} cx={236 + (i % 2) * 6} cy={178} rx={118 + i * 10} ry={56 + i * 8} strokeWidth={0.8 + (i % 3) * 0.7} />
          ))}
        </g>
      );
    default:
      return null;
  }
}

/* ---------- ornaments ---------- */

function CloudOrnament({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
  return (
    <g
      transform={`translate(${cx} ${cy}) ${flip ? "scale(-1, 1)" : ""}`}
      opacity="0.55"
      stroke="rgba(255,240,210,0.32)"
      strokeWidth="0.6"
      fill="none"
    >
      <path d="M -10 0 Q -6 -8 0 -4 Q 6 -10 12 -2 Q 8 4 0 2 Q -6 6 -10 0 Z" />
      <path d="M -6 -1 Q -4 -4 0 -2" />
    </g>
  );
}

function StoneEyes({ id, variant = "oval" }: { id: string; variant?: "oval" | "rect" | "moon" | "leaf" | "round" | "tablet" }) {
  // Each variant gets a different scatter, but always 5–7 eyes with golden halo.
  const eyes: { cx: number; cy: number; r: number; alpha: number }[] = (() => {
    switch (variant) {
      case "rect":
        return [
          { cx: 110, cy: 240, r: 3.4, alpha: 0.85 },
          { cx: 360, cy: 102, r: 2.8, alpha: 0.7 },
          { cx: 380, cy: 250, r: 2.4, alpha: 0.65 },
          { cx: 92, cy: 100, r: 2.0, alpha: 0.55 },
          { cx: 235, cy: 245, r: 1.8, alpha: 0.5 },
        ];
      case "moon":
        return [
          { cx: 130, cy: 215, r: 3.2, alpha: 0.8 },
          { cx: 348, cy: 100, r: 2.6, alpha: 0.7 },
          { cx: 360, cy: 220, r: 2.2, alpha: 0.6 },
          { cx: 110, cy: 110, r: 2.0, alpha: 0.55 },
        ];
      case "leaf":
        return [
          { cx: 120, cy: 230, r: 3.4, alpha: 0.85 },
          { cx: 360, cy: 230, r: 2.6, alpha: 0.65 },
          { cx: 350, cy: 100, r: 2.0, alpha: 0.55 },
          { cx: 110, cy: 100, r: 2.2, alpha: 0.6 },
        ];
      case "round":
        return [
          { cx: 130, cy: 240, r: 3.4, alpha: 0.85 },
          { cx: 340, cy: 120, r: 2.6, alpha: 0.7 },
          { cx: 340, cy: 240, r: 2.2, alpha: 0.6 },
          { cx: 130, cy: 120, r: 2.0, alpha: 0.55 },
          { cx: 240, cy: 270, r: 1.8, alpha: 0.5 },
        ];
      case "tablet":
        return [
          { cx: 95, cy: 245, r: 3.0, alpha: 0.8 },
          { cx: 388, cy: 245, r: 2.6, alpha: 0.65 },
          { cx: 90, cy: 100, r: 2.0, alpha: 0.55 },
          { cx: 392, cy: 100, r: 2.0, alpha: 0.55 },
        ];
      default:
        return [
          { cx: 100, cy: 220, r: 4, alpha: 0.9 },
          { cx: 380, cy: 230, r: 3.2, alpha: 0.78 },
          { cx: 130, cy: 250, r: 2.4, alpha: 0.65 },
          { cx: 350, cy: 130, r: 2.6, alpha: 0.7 },
          { cx: 115, cy: 130, r: 2.2, alpha: 0.6 },
          { cx: 365, cy: 280, r: 1.8, alpha: 0.5 },
        ];
    }
  })();

  return (
    <g>
      {eyes.map((e, i) => (
        <g key={i} opacity={e.alpha}>
          {/* halo */}
          <circle cx={e.cx} cy={e.cy} r={e.r * 2.4} fill="#d4b583" opacity="0.18" />
          {/* outer ring */}
          <circle cx={e.cx} cy={e.cy} r={e.r * 1.5} fill="none" stroke="#d4b583" strokeWidth="0.4" opacity="0.55" />
          {/* eye body */}
          <circle cx={e.cx} cy={e.cy} r={e.r} fill="#c9a571" />
          {/* iris */}
          <circle cx={e.cx} cy={e.cy} r={e.r * 0.5} fill="#5a3f1f" />
          {/* highlight */}
          <circle cx={e.cx - e.r * 0.3} cy={e.cy - e.r * 0.3} r={e.r * 0.25} fill="rgba(255,240,210,0.7)" />
        </g>
      ))}
    </g>
  );
}

/* ---------- helpers ---------- */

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

export const markingForIndex = (i: number): Marking => {
  const markings: Marking[] = [
    "golden-star",
    "banana-leaf",
    "green-ripple",
    "eel-yellow",
    "brow-stripe",
    "fish-brain",
  ];
  return markings[i % markings.length];
};
