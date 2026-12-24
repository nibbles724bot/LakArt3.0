/** 形制線描。上為俯視或斜視，重點在輪廓差異。 */
export default function FormDrawing({ id, name }: { id: string; name: string }) {
  return (
    <svg viewBox="0 0 200 140" className="w-full max-w-[260px]" role="img" aria-label={`${name}線描示意圖`}
      fill="var(--stage-b)" stroke="var(--fg)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {shapes[id]}
    </svg>
  );
}

const shapes: Record<string, React.ReactNode> = {
  bing: (
    <>
      <path d="M22 72 Q28 40 100 38 Q176 40 178 74 L176 90 Q160 116 98 114 Q30 112 22 88 Z" />
      <path d="M22 72 Q34 100 100 100 Q168 98 178 74" fill="none" />
      <path d="M84 40 Q84 24 104 24 Q124 24 124 40 L124 62 Q104 74 84 62 Z" />
      <ellipse cx="104" cy="36" rx="19" ry="8" fill="none" />
    </>
  ),
  sanzu: (
    <>
      <path d="M46 88 L40 122 L54 122 L64 92 Z M154 88 L160 122 L146 122 L136 92 Z M92 96 L94 130 L106 130 L108 96 Z" />
      <path d="M24 62 L24 78 Q40 104 100 104 Q160 104 176 78 L176 62 Z" />
      <ellipse cx="100" cy="62" rx="76" ry="26" />
      <ellipse cx="100" cy="62" rx="62" ry="19" fill="none" opacity=".6" />
    </>
  ),
  biyong: (
    <>
      {[34, 56, 78, 100, 122, 144, 166].map((x) => (
        <path key={x} d={`M${x - 6} 84 L${x - 9} ${120 - Math.abs(x - 100) * 0.14} L${x + 9} ${120 - Math.abs(x - 100) * 0.14} L${x + 6} 84 Z`} />
      ))}
      <path d="M20 58 L22 76 Q40 102 100 102 Q160 102 178 76 L180 58 Z" />
      <ellipse cx="100" cy="58" rx="80" ry="28" />
      <ellipse cx="100" cy="58" rx="70" ry="23" fill="#2B3634" />
      <ellipse cx="100" cy="53" rx="50" ry="15" />
    </>
  ),
  ji: (
    <>
      <path d="M134 92 L138 122 L150 122 L152 88 Z M50 92 L46 122 L34 122 L36 88 Z" />
      <path d="M62 22 Q100 10 138 22 Q148 60 172 98 Q100 110 28 98 Q52 60 62 22 Z" />
      <path d="M70 30 Q100 20 130 30 Q140 62 160 92 M70 30 Q60 62 40 92" fill="none" />
      <path d="M71 32 Q100 22 129 32 L132 44 Q100 58 68 44 Z" fill="#2B3634" />
    </>
  ),
  chaoshou: (
    <>
      <path d="M56 22 L144 22 L166 84 L34 84 Z" />
      <path d="M34 84 L166 84 L166 118 L146 118 L144 98 L56 98 L54 118 L34 118 Z" />
      <path d="M56 98 L144 98 L146 118 L54 118 Z" fill="#2B3634" stroke="none" />
      <path d="M64 28 L136 28 L153 78 L47 78 Z" fill="none" />
      <path d="M64 28 L136 28 L141 42 Q100 52 59 42 Z" fill="#2B3634" />
    </>
  ),
  suixing: (
    <>
      <path d="M36 44 Q48 16 88 24 Q120 10 150 30 Q184 40 174 74 Q180 106 144 114 Q100 128 62 116 Q20 110 26 78 Q20 58 36 44 Z" />
      <path d="M70 58 Q100 46 136 60 Q150 82 132 98 Q98 108 70 96 Q54 78 70 58 Z" fill="none" />
      <path d="M72 58 Q100 46 134 60 Q104 74 72 58 Z" fill="#2B3634" />
      <path d="M40 56 q8 -12 18 -4 q6 -14 18 -6 q10 -10 18 0 M128 34 q10 -6 14 4 q12 -2 10 10 q10 4 4 14 M38 92 q6 -10 14 -2 q0 10 8 12" fill="none" />
    </>
  ),
};
