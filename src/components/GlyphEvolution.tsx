/**
 * Stylized reconstructions of how a pictograph evolved across scripts.
 * oracle (甲骨文) · bronze (金文) · seal (小篆) drawn as SVG in currentColor;
 * regular (楷书) renders the living Unicode glyph. These are evocative, not
 * paleographically exact — the point is to feel the image dissolve into form.
 */
export type Stage = "oracle" | "bronze" | "seal" | "regular";

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 5.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Art({ char, stage }: { char: string; stage: Stage }) {
  const k = `${char}-${stage}`;
  switch (k) {
    // ── 日 sun ──
    case "日-oracle": return (<g {...S}><circle cx="50" cy="50" r="30" /><circle cx="50" cy="50" r="4" fill="currentColor" stroke="none" /></g>);
    case "日-bronze": return (<g {...S}><rect x="24" y="22" width="52" height="56" rx="26" /><line x1="38" y1="50" x2="62" y2="50" /></g>);
    case "日-seal":   return (<g {...S}><rect x="32" y="16" width="36" height="68" rx="17" /><line x1="32" y1="50" x2="68" y2="50" /></g>);
    // ── 月 moon ──
    case "月-oracle": return (<g {...S}><path d="M62 20 C40 30 40 70 62 80 C50 64 50 36 62 20 Z" /><line x1="55" y1="42" x2="60" y2="46" /></g>);
    case "月-bronze": return (<g {...S}><path d="M64 18 C38 28 38 72 64 82 C49 64 49 36 64 18 Z" /><line x1="56" y1="44" x2="61" y2="48" /></g>);
    case "月-seal":   return (<g {...S}><path d="M62 12 C40 26 40 74 62 88 C50 66 50 34 62 12 Z" /><line x1="53" y1="40" x2="58" y2="44" /><line x1="53" y1="54" x2="58" y2="58" /></g>);
    // ── 山 mountain ──
    case "山-oracle": return (<g {...S}><path d="M16 76 L30 44 L42 72 L50 30 L58 72 L70 44 L84 76" /></g>);
    case "山-bronze": return (<g {...S}><path d="M18 74 L32 48 L44 70 L50 34 L56 70 L68 48 L82 74" /><line x1="18" y1="76" x2="82" y2="76" /></g>);
    case "山-seal":   return (<g {...S}><line x1="22" y1="78" x2="78" y2="78" /><line x1="50" y1="78" x2="50" y2="24" /><line x1="30" y1="78" x2="30" y2="44" /><line x1="70" y1="78" x2="70" y2="44" /></g>);
    // ── 水 water ──
    case "水-oracle": return (<g {...S}><path d="M50 16 C44 34 56 50 50 84" /><path d="M30 34 C26 44 30 54 28 64" /><path d="M70 34 C74 44 70 54 72 64" /></g>);
    case "水-bronze": return (<g {...S}><path d="M50 14 C42 36 58 52 50 86" /><path d="M28 30 C24 44 30 52 26 66" /><path d="M72 30 C76 44 70 52 74 66" /></g>);
    case "水-seal":   return (<g {...S}><path d="M50 12 C44 38 56 56 50 88" /><path d="M34 26 C28 44 36 58 30 72" /><path d="M66 26 C72 44 64 58 70 72" /></g>);
    // ── 木 tree ──
    case "木-oracle": return (<g {...S}><line x1="50" y1="14" x2="50" y2="86" /><path d="M50 34 L30 18 M50 34 L70 18" /><path d="M50 62 L28 82 M50 62 L72 82" /></g>);
    case "木-bronze": return (<g {...S}><line x1="50" y1="16" x2="50" y2="86" /><path d="M50 30 L28 16 M50 30 L72 16" /><path d="M50 60 L28 84 M50 60 L72 84" /></g>);
    case "木-seal":   return (<g {...S}><line x1="50" y1="14" x2="50" y2="86" /><line x1="26" y1="36" x2="74" y2="36" /><path d="M50 50 L26 84 M50 50 L74 84" /></g>);
    // ── 人 person ──
    case "人-oracle": return (<g {...S}><path d="M58 16 C50 34 46 46 38 84" /><path d="M50 44 C56 58 58 70 60 84" /></g>);
    case "人-bronze": return (<g {...S}><path d="M56 18 C48 36 46 48 40 84" /><path d="M50 46 C56 60 58 72 62 84" /></g>);
    case "人-seal":   return (<g {...S}><path d="M52 14 C48 36 44 54 30 86" /><path d="M52 40 C56 58 60 72 72 86" /></g>);
    default: return null;
  }
}

export default function GlyphEvolution({ char, stage, className = "" }: { char: string; stage: Stage; className?: string }) {
  if (stage === "regular") {
    return (
      <div className={`grid place-items-center ${className}`}>
        <span className="brush leading-none" style={{ fontSize: "62px" }}>{char}</span>
      </div>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={`${char} ${stage}`}>
      <Art char={char} stage={stage} />
    </svg>
  );
}
