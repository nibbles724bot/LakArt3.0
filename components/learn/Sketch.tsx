/** 圖解小圖：磨墨步驟、好硯四試、挑硯六招，以及開場的書案圖。 */
const stone = (
  <g>
    <path d="M22 96 L46 72 L154 72 L178 96 L178 110 L22 110 Z" fill="#40323a" />
    <path d="M36 95 L54 77 L146 77 L164 95 Z" fill="#54424b" />
    <path d="M22 96 L178 96" fill="none" />
  </g>
);
const pool = <ellipse cx="100" cy="86" rx="38" ry="6" fill="#050404" stroke="none" />;
const stick = <path d="M90 24 L110 24 L110 84 L90 84 Z" fill="#0c0a09" />;
const drop = (x: number, y: number, s = 1) => (
  <path d={`M${x} ${y} q${9 * s} ${13 * s} 0 ${19 * s} q${-9 * s} ${-6 * s} 0 ${-19 * s} Z`} fill="#9db8c4" stroke="#9db8c4" />
);
const cross = <path d="M150 20 L172 42 M172 20 L150 42" stroke="#D9776A" strokeWidth="3" />;
const magnifier = (x: number, y: number) => (
  <g>
    <circle cx={x} cy={y} r="24" fill="rgba(157,184,196,0.16)" strokeWidth="2.5" />
    <path d={`M${x + 17} ${y + 17} L${x + 36} ${y + 36}`} strokeWidth="5" />
  </g>
);
const brush = (
  <g>
    <path d="M150 10 L112 62" strokeWidth="5" />
    <path d="M116 56 Q100 66 96 84 Q112 78 121 62 Z" fill="#e6dccb" />
  </g>
);

const art: Record<string, React.ReactNode> = {
  // 磨墨
  "step-1": <>{stone}<ellipse cx="100" cy="86" rx="16" ry="3.5" fill="#9db8c4" stroke="none" />{drop(100, 26)}{drop(100, 54, 0.7)}</>,
  "step-2": <>{stone}{stick}<path d="M122 28 L122 80 M122 80 L136 80" strokeDasharray="3 4" /><path d="M100 4 L100 16 M95 11 L100 17 L105 11" /></>,
  "step-3": <>{stone}{pool}{stick}<path d="M66 60 A36 11 0 1 0 134 60" fill="none" strokeWidth="2.2" /><path d="M127 63 L134 59 L138 67" fill="none" strokeWidth="2.2" /></>,
  "step-4": <>{stone}{pool}<path d="M72 85 Q100 81 128 85" stroke="#b9a9a0" strokeWidth="3" fill="none" />{magnifier(100, 50)}<path d="M84 51 Q100 45 116 51" fill="none" strokeWidth="3" /></>,
  "step-5": <>{stone}<path d="M60 86 Q80 80 100 86 T140 86" stroke="#9db8c4" strokeWidth="2.4" fill="none" />{drop(74, 32, 0.8)}{drop(100, 22, 0.8)}{drop(126, 32, 0.8)}<path d="M8 126 L64 126" strokeWidth="7" stroke="#0c0a09" /><path d="M8 122 L64 122" /></>,
  // 好硯四試
  "test-下墨": <>{stone}{pool}{stick}<path d="M48 54 L78 54 M71 48 L78 54 L71 60 M152 54 L122 54 M129 48 L122 54 L129 60" fill="none" /></>,
  "test-發墨": <>{stone}{pool}<path d="M80 84 Q100 80 122 84" stroke="#fff" strokeWidth="2" fill="none" /><path d="M100 28 L100 50 M72 38 L82 56 M128 38 L118 56" /></>,
  "test-護毫": <>{stone}{brush}</>,
  "test-貯墨": <>{stone}<path d="M76 86 Q78 64 100 64 Q122 64 124 86 Z" fill="#9db8c4" stroke="#cfe0e6" /><path d="M88 74 Q92 69 99 69" stroke="#fff" fill="none" /><circle cx="150" cy="34" r="17" fill="none" /><path d="M150 24 L150 34 L158 38" fill="none" /></>,
  // 挑硯
  "buy-0": <>{stone}{pool}{brush}<path d="M20 20 L62 14 L70 58 L28 64 Z" fill="#e6dccb" /><path d="M34 28 L54 25 M44 22 L47 52 M36 44 Q44 40 58 48" stroke="#0c0a09" strokeWidth="2.6" fill="none" /></>,
  "buy-1": <>{stone}<path d="M100 77 L146 77 L164 95 L100 95 Z" fill="#6d5663" stroke="none" />{[110, 122, 134, 146, 116, 140].map((x, i) => <circle key={x} cx={x} cy={82 + (i % 3) * 5} r="1.8" fill="#a9c6dd" stroke="none" />)}<path d="M100 18 L100 110" strokeDasharray="4 4" />{drop(134, 38)}</>,
  "buy-2": <>{stone}{[72, 100, 128].map((x) => <circle key={x} cx={x} cy="80" r="7" fill="#9db8c4" stroke="#cfe0e6" />)}<path d="M66 56 Q86 46 104 56 M104 56 L97 51 M104 56 L97 60" fill="none" />{cross}</>,
  "buy-3": <>{stone}<path d="M118 77 L146 77 L156 87 L124 90 Z" fill="#8b6d62" strokeDasharray="3 3" />{magnifier(132, 54)}</>,
  "buy-4": <><path d="M30 60 L70 28 L176 28 L176 66 L136 104 L30 104 Z" fill="#40323a" /><path d="M30 60 L136 60 L136 104 M136 60 L176 28" fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${88 + i * 18} 28 L${50 + i * 21} 60 Q${46 + i * 21} 82 ${54 + i * 21} 104`} fill="none" stroke="#c9b3a6" strokeWidth="2.4" />)}</>,
  "buy-5": <>{stone}<path d="M44 90 L56 78 L92 78 L84 94 Z" fill="#1b120c" stroke="none" /><path d="M124 28 L152 28 L152 56 Q152 64 144 64 L132 64 Q124 64 124 56 Z M124 36 Q112 36 114 46 Q115 53 124 52" fill="#6b4a2c" /><path d="M126 66 Q108 68 92 80" stroke="#8a6034" strokeWidth="3" fill="none" /></>,
};

export default function Sketch({ id, label, className = "" }: { id: string; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 136" role="img" aria-label={label} className={`block w-full bg-ink ${className}`}
      stroke="#B89968" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {art[id]}
    </svg>
  );
}

/** 開場圖：墨條＋水＋硯＝墨汁，四寶各在其位。 */
export function DeskScene() {
  const label = { fill: "#F5EFE4", stroke: "none", fontSize: 19, textAnchor: "middle" as const, className: "font-han" };
  return (
    <svg viewBox="0 0 720 270" role="img" aria-label="筆、墨、紙、硯四樣東西放在書桌上的示意圖" className="hidden w-full bg-ink sm:block"
      stroke="#B89968" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <Items />
      <g {...label}><text x="90" y="240">筆</text><text x="250" y="240">墨</text><text x="420" y="240">硯</text><text x="610" y="240">紙</text></g>
    </svg>
  );
}
/** 手機版排成兩列，圖與字才不會縮到看不清。 */
export function DeskSceneMobile() {
  return (
    <div className="grid grid-cols-2 gap-px bg-[var(--rule)] sm:hidden">
      {([["筆", "10 20 160 190"], ["墨", "184 20 130 190"], ["硯", "322 20 200 190"], ["紙", "530 20 170 190"]] as const).map(([t, vb]) => (
        <figure key={t} className="bg-ink p-3 text-center">
          <svg viewBox={vb} role="img" aria-label={t} className="mx-auto h-32" stroke="#B89968" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <Items />
          </svg>
          <figcaption className="font-han text-[17px] text-paper">{t}</figcaption>
        </figure>
      ))}
    </div>
  );
}
function Items() {
  return (
    <>
      <path d="M128 36 L82 150" strokeWidth="8" />
      <path d="M87 138 Q66 158 62 196 Q88 176 97 142 Z" fill="#e6dccb" />
      <path d="M222 60 L262 48 L262 180 L222 192 Z M262 48 L276 56 L276 186 L262 180 M222 192 L236 199 L276 186" fill="#14100e" />
      <path d="M236 82 L248 78 M242 80 L242 128 M234 104 L250 99" fill="none" />
      <path d="M352 96 L488 96 L512 172 L328 172 Z M328 172 L512 172 L512 196 L328 196 Z" fill="#40323a" />
      <path d="M362 104 L478 104 L497 164 L343 164 Z" fill="#54424b" />
      <path d="M362 104 L478 104 L483 122 Q420 134 357 122 Z" fill="#050404" />
      <path d="M548 62 L672 62 L672 190 L548 190 Z" fill="#e6dccb" />
      <path d="M540 56 L680 56 M540 196 L680 196" strokeWidth="8" />
      <path d="M582 96 L638 92 M611 78 L610 170 M610 104 Q596 134 570 146 M611 104 Q628 134 652 144" stroke="#14100e" strokeWidth="6" fill="none" />
    </>
  );
}
