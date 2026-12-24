/** 石品示意圖：程式繪製，用來抓「長什麼樣子」，不能當鑑定依據。 */
const rnd = (i: number, s: number) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
// 固定小數位，避免伺服器與瀏覽器的浮點差異造成 hydration 不一致
const r1 = (n: number) => Math.round(n * 10) / 10;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const base: Record<string, string> = {
  qinghua: "#4b3c48", yunao: "#4a3640", jiaoye: "#55424a", huona: "#574049", tianqing: "#56616b",
  bingwen: "#48363f", shiyan: "#4a343c", jinxing: "#20272d", jinyun: "#242a2e", meiwen: "#434d53",
  luowen: "#363f45", yuzi: "#465054", shuibo: "#3d6153", shanyu: "#a98247",
};

export default function FigureSwatch({ id, name, className = "block w-full aspect-[20/13]", fit = "xMidYMid slice" }: { id: string; name: string; className?: string; fit?: string }) {
  const b = `sw-${id}-blur`;
  return (
    <svg viewBox="0 0 200 130" preserveAspectRatio={fit} className={className} role="img" aria-label={`${name}示意圖`}>
      <defs>
        <filter id={b} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width="200" height="130" fill={base[id]} />
      {draw(id, `url(#${b})`)}
    </svg>
  );
}

function draw(id: string, blur: string) {
  switch (id) {
    case "qinghua":
      return range(130).map((i) => (
        <ellipse key={i} cx={r1(rnd(i, 1) * 200)} cy={r1(rnd(i, 2) * 130)} rx={r1(0.7 + rnd(i, 3) * 1.8)} ry={r1(0.6 + rnd(i, 4))} fill="#8fb0cc" opacity={r1(0.3 + rnd(i, 5) * 0.5)} />
      ));
    case "yunao":
      return (
        <>
          <ellipse cx="100" cy="66" rx="72" ry="42" fill="#8a3f45" opacity=".6" filter={blur} />
          <g filter={blur} fill="#dfe3dd">
            <ellipse cx="98" cy="64" rx="42" ry="24" opacity=".75" />
            <ellipse cx="118" cy="74" rx="26" ry="16" opacity=".6" />
            <ellipse cx="82" cy="58" rx="18" ry="12" />
          </g>
        </>
      );
    case "jiaoye":
      return <path d="M-10 95 Q40 20 120 22 Q190 24 215 60 L215 105 Q120 120 -10 125 Z" fill="#cbbdb8" opacity=".75" filter={blur} />;
    case "huona":
      return (
        <g filter={blur}>
          <ellipse cx="80" cy="60" rx="55" ry="26" fill="#a33a35" opacity=".8" transform="rotate(-14 80 60)" />
          <ellipse cx="74" cy="60" rx="26" ry="12" fill="#5c1a1c" transform="rotate(-14 74 60)" />
          <ellipse cx="162" cy="96" rx="22" ry="10" fill="#a33a35" opacity=".6" />
        </g>
      );
    case "tianqing":
      return (
        <g filter={blur}>
          <ellipse cx="70" cy="40" rx="80" ry="34" fill="#7f909c" opacity=".7" />
          <ellipse cx="150" cy="100" rx="60" ry="26" fill="#6f7f8c" opacity=".7" />
        </g>
      );
    case "bingwen":
      return (
        <g fill="none" stroke="#e6e0da" strokeLinejoin="round">
          <path d="M-5 30 L38 44 L70 22 L112 50 L150 34 L205 58" strokeWidth="1.5" />
          <path d="M38 44 L52 88 L96 104 L112 50 M96 104 L120 135 M52 88 L10 112 M150 34 L162 86 L205 100 M162 86 L96 104" strokeWidth=".9" opacity=".8" />
        </g>
      );
    case "shiyan":
      return [[72, 62, 25], [146, 84, 14]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#b9b56f" />
          <circle cx={x} cy={y} r={r * 0.8} fill="none" stroke="#6c6b35" strokeWidth="1.4" />
          <circle cx={x} cy={y} r={r * 0.58} fill="#8f9a55" stroke="#4d5227" />
          <circle cx={x} cy={y} r={r * 0.36} fill="#c9c784" />
          <circle cx={x} cy={y} r={r * 0.17} fill="#17130f" />
        </g>
      ));
    case "jinxing":
      return range(60).map((i) => (
        <circle key={i} cx={r1(rnd(i, 7) * 200)} cy={r1(rnd(i, 8) * 130)} r={r1(0.6 + rnd(i, 9) ** 3 * 3)} fill="#e9c46a" opacity={r1(0.6 + rnd(i, 3) * 0.4)} />
      ));
    case "jinyun":
      return (
        <g fill="none" stroke="#d9a94f" filter={blur}>
          <path d="M-10 80 Q50 30 105 68 T210 50" strokeWidth="24" opacity=".7" />
          <path d="M20 108 Q90 80 170 104" strokeWidth="12" opacity=".6" />
        </g>
      );
    case "meiwen":
      return range(15).map((i) => {
        const x = 8 + (i % 3) * 64 + (Math.floor(i / 3) % 2) * 16;
        const y = 18 + Math.floor(i / 3) * 24;
        return <path key={i} d={`M${x} ${y} q24 -11 50 0 q-26 -3 -50 0`} fill="#0f1417" stroke="#0f1417" strokeWidth="1.4" />;
      });
    case "luowen":
      return range(44).map((i) => (
        <path key={i} d={`M0 ${i * 3} Q50 ${i * 3 - 3} 100 ${i * 3} T200 ${i * 3}`} fill="none" stroke={i % 2 ? "#59656c" : "#20272b"} strokeWidth=".9" />
      ));
    case "yuzi":
      return range(420).map((i) => (
        <circle key={i} cx={(i % 28) * 7.3 + (Math.floor(i / 28) % 2) * 3.6} cy={Math.floor(i / 28) * 9 + 2} r={r1(1 + rnd(i, 4))} fill="#1d2427" opacity=".8" />
      ));
    case "shuibo":
      return range(12).map((i) => (
        <path key={i} d={`M-5 ${i * 12} Q35 ${i * 12 - 13} 75 ${i * 12} T155 ${i * 12} T235 ${i * 12}`} fill="none" stroke={i % 2 ? "#6f9c86" : "#244237"} strokeWidth={1.5 + (i % 3)} opacity=".75" />
      ));
    case "shanyu":
      return (
        <g filter={blur}>
          <ellipse cx="60" cy="40" rx="70" ry="28" fill="#c9a05c" opacity=".8" />
          <ellipse cx="160" cy="105" rx="60" ry="22" fill="#8a662f" opacity=".7" />
        </g>
      );
    default:
      return null;
  }
}
