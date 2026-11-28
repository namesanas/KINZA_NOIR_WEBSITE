import { contrastOn } from "@/lib/catalog";

/* Clean tee illustration used whenever a product has no photos yet. */

const TEE =
  "M138 46 C 160 70, 240 70, 262 46 L 330 66 L 394 150 L 340 184 L 318 156 L 320 424 L 80 424 L 82 156 L 60 184 L 6 150 L 70 66 Z";

export function TeeArt({ hex, text, side = "front" }: { hex: string; text?: string; side?: "front" | "back" }) {
  const ink = contrastOn(hex);
  const lines = (text ?? "").split("\n").filter(Boolean);
  const big = side === "back";
  const fontSize = big ? (lines.length > 2 ? 34 : 42) : 18;
  const lineH = fontSize * 1.08;
  const startY = big ? 240 - ((lines.length - 1) * lineH) / 2 : 150;
  const cx = big ? 200 : 246;

  return (
    <svg viewBox="0 0 400 470" className="tee" aria-hidden="true">
      <defs>
        <linearGradient id={`shade-${hex.slice(1)}-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <path d={TEE} fill={hex} />
      <path d={TEE} fill={`url(#shade-${hex.slice(1)}-${side})`} />
      {side === "front" ? (
        <path d="M138 46 C 160 70, 240 70, 262 46" fill="none" stroke={ink} strokeOpacity="0.18" strokeWidth="6" />
      ) : (
        <path d="M150 50 C 175 60, 225 60, 250 50" fill="none" stroke={ink} strokeOpacity="0.14" strokeWidth="5" />
      )}
      <path d="M82 156 L 86 420 M318 156 L 314 420" stroke="#000" strokeOpacity="0.06" strokeWidth="2" />
      {lines.map((l, i) => (
        <text
          key={i}
          x={cx}
          y={startY + i * lineH}
          textAnchor="middle"
          fill={ink}
          style={{ font: `700 ${fontSize}px var(--font-display), sans-serif`, letterSpacing: big ? "0.06em" : "0.08em" }}
        >
          {l}
        </text>
      ))}
    </svg>
  );
}
