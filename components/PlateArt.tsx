import FigureSwatch from "./learn/FigureSwatch";

/** 影像志圖版：每張圖都對應自己的圖說。石品類直接沿用硯學頁的石品圖。 */
const swatch: Record<string, string> = { g02: "shiyan", g04: "jiaoye", g07: "meiwen", g08: "yunao" };

export default function PlateArt({ id, caption, large = false }: { id: string; caption: string; large?: boolean }) {
  const cover = "absolute inset-0 h-full w-full";
  const fit = large ? "xMidYMid meet" : "xMidYMid slice"; // 燈箱顯示完整圖，不裁切
  if (swatch[id]) return <FigureSwatch id={swatch[id]} name={caption} className={cover} fit={fit} />;
  const p = `plate-${id}${large ? "-lg" : ""}`;
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio={fit} className={cover} role="img" aria-label={`${caption}示意圖`}>
      <defs>
        <filter id={`${p}-soft`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id={`${p}-fine`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
        <linearGradient id={`${p}-stone`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b8c90" /><stop offset=".5" stopColor="#55656a" /><stop offset="1" stopColor="#3d4a4e" />
        </linearGradient>
        <linearGradient id={`${p}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe6df" /><stop offset="1" stopColor="#b9c6bd" />
        </linearGradient>
      </defs>
      <svg width="400" height="400" overflow="hidden">{scenes[id]?.(p)}</svg>
    </svg>
  );
}

const vertical = (text: string, x: number, y: number, size: number, gap: number, fill: string) =>
  text.split("").map((c, i) => (
    <text key={i} x={x} y={y + i * gap} fontSize={size} textAnchor="middle" fill={fill} className="font-han">{c}</text>
  ));

const scenes: Record<string, (p: string) => React.ReactNode> = {
  // 硯堂微觀：斜光下的石面與墨池邊緣
  g01: (p) => (
    <>
      <rect width="400" height="400" fill={`url(#${p}-stone)`} />
      <ellipse cx="110" cy="90" rx="170" ry="80" fill="#b9c7c6" opacity=".55" filter={`url(#${p}-soft)`} />
      <path d="M-20 300 Q120 210 260 250 T430 220 L430 420 L-20 420 Z" fill="#1b2325" />
      <path d="M-20 300 Q120 210 260 250 T430 220" fill="none" stroke="#c8d4d2" strokeWidth="3" opacity=".8" />
      <path d="M40 330 Q150 280 280 300" fill="none" stroke="#eef3f0" strokeWidth="10" opacity=".35" filter={`url(#${p}-fine)`} />
    </>
  ),
  // 硯銘
  g03: (p) => (
    <>
      <rect width="400" height="400" fill="#6b4c55" />
      <ellipse cx="120" cy="80" rx="180" ry="110" fill="#a58790" opacity=".55" filter={`url(#${p}-soft)`} />
      <rect x="112" y="24" width="176" height="352" fill="none" stroke="#3f2a31" strokeWidth="2" />
      {vertical("貞元四", 238, 108, 62, 104, "#cdb7ba")}
      {vertical("貞元四", 236, 106, 62, 104, "#35222a")}
      {vertical("年滌硯", 164, 108, 62, 104, "#cdb7ba")}
      {vertical("年滌硯", 162, 106, 62, 104, "#35222a")}
    </>
  ),
  // 案頭一景
  g05: (p) => (
    <>
      <rect width="400" height="400" fill={`url(#${p}-wall)`} />
      <g fill="#fbfaf2" opacity=".6" filter={`url(#${p}-fine)`} transform="skewX(-18)">
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={170 + c * 62} y={30 + r * 66} width="52" height="56" />))}
      </g>
      <rect y="290" width="400" height="110" fill="#a98a63" />
      <rect y="290" width="400" height="5" fill="#cdb18a" />
      <ellipse cx="236" cy="334" rx="96" ry="12" fill="#5b4429" opacity=".45" filter={`url(#${p}-fine)`} />
      <path d="M160 296 L306 296 L328 328 L138 328 Z" fill="#5c6d72" />
      <path d="M176 301 L290 301 L304 321 L162 321 Z" fill="#1b2325" />
      <path d="M138 328 L328 328 L328 340 L138 340 Z" fill="#3d4a4e" />
      <path d="M44 306 L82 306 L77 226 L49 226 Z" fill="#f1f3ec" />
      <path d="M58 230 L44 120 M65 230 L68 100 M70 230 L92 128" stroke="#7a5f2e" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 122 l-7 -28 l14 24 Z M68 102 l-3 -32 l9 32 Z M91 130 l12 -28 l-3 30 Z" fill="#2a2f2e" />
    </>
  ),
  // 宣紙與印
  g06: () => (
    <>
      <rect width="400" height="400" fill="#f4f3ea" />
      {Array.from({ length: 46 }, (_, i) => (
        <path key={i} d={`M${(i * 97) % 400} ${(i * 61) % 400} q${8 + (i % 4) * 6} ${(i % 5) - 9} ${26 + (i % 3) * 9} ${(i % 7) - 3}`} fill="none" stroke="#c9c6b2" strokeWidth=".9" />
      ))}
      <rect x="138" y="138" width="124" height="124" rx="3" fill="#a5342a" />
      <rect x="147" y="147" width="106" height="106" fill="none" stroke="#f4f3ea" strokeWidth="2.5" />
      <text x="200" y="196" fontSize="46" textAnchor="middle" fill="#f4f3ea" className="font-han">素</text>
      <text x="200" y="244" fontSize="46" textAnchor="middle" fill="#f4f3ea" className="font-han">心</text>
    </>
  ),
  // 硯背款識
  g09: (p) => (
    <>
      <rect width="400" height="400" fill="#dbe2db" />
      <ellipse cx="206" cy="372" rx="130" ry="14" fill="#4b5a55" opacity=".5" filter={`url(#${p}-fine)`} />
      <rect x="78" y="26" width="244" height="340" rx="10" fill={`url(#${p}-stone)`} />
      <rect x="100" y="48" width="200" height="296" rx="4" fill="#435156" />
      <path d="M100 344 L100 48 L300 48" fill="none" stroke="#243034" strokeWidth="4" />
      {vertical("元豐三年", 232, 112, 42, 62, "#d5dcd6")}
      {vertical("東坡", 158, 176, 42, 62, "#d5dcd6")}
    </>
  ),
  // 墨色三層
  g10: (p) => (
    <>
      <rect width="400" height="400" fill="#f4f3ea" />
      <path d="M-20 170 Q90 110 200 150 T430 120 L430 230 Q210 250 -20 230 Z" fill="#a9b1ad" opacity=".75" filter={`url(#${p}-fine)`} />
      <path d="M-20 240 Q110 170 230 215 T430 190 L430 310 L-20 310 Z" fill="#69736f" opacity=".85" filter={`url(#${p}-fine)`} />
      <path d="M-20 305 Q140 240 260 285 T430 265 L430 420 L-20 420 Z" fill="#252d2b" filter={`url(#${p}-fine)`} />
    </>
  ),
};
