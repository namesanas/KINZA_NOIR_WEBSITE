import type { PrintArt } from "@/lib/types";
import needleLogo from "@/content/brand/through-needle.svg";
import { useId } from "react";
import { contrastOn } from "@/lib/catalog";

const outline = "M138 47 Q200 67 262 47 L324 66 Q334 69 340 80 L390 154 L339 189 L316 159 L320 411 Q264 424 199 418 Q135 425 80 414 L84 159 L61 188 L10 154 L60 79 Q66 68 76 66 Z";

export function TeeArt({ hex, art = "", side = "front" }: { hex: string; art?: PrintArt; side?: "front" | "back" }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ink = contrastOn(hex);
  const front = side === "front";
  const branded = typeof art !== "string";
  const lines = branded ? [] : art.split("\n").filter(Boolean);
  const mark = front ? { x: 220, y: 123, width: 50, height: 25 } : { x: 129, y: 165, width: 142, height: 70 };
  const widest = Math.max(1, ...lines.map(line => Array.from(line).length));
  const typeSize = front ? Math.min(21, 98 / (widest * .68)) : Math.min(44, 172 / (widest * .68));
  const x = front ? 245 : 200;
  const y = front ? 146 : 200 - (lines.length - 1) * typeSize * .42;
  return (
    <svg viewBox="0 22 400 435" className="tee" aria-hidden="true">
      <defs>
        <linearGradient id={id+"-fold"} x2="1" y2=".18" gradientUnits="objectBoundingBox">
          <stop stopColor="#fff" stopOpacity=".16"/><stop offset=".14" stopColor="#000" stopOpacity=".10"/>
          <stop offset=".28" stopColor="#fff" stopOpacity=".07"/><stop offset=".52" stopColor="#000" stopOpacity=".03"/>
          <stop offset=".74" stopColor="#fff" stopOpacity=".10"/><stop offset=".86" stopColor="#000" stopOpacity=".15"/>
          <stop offset="1" stopColor="#fff" stopOpacity=".04"/>
        </linearGradient>
        <pattern id={id+"-knit"} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 1l1 1 1-1" stroke={ink} strokeWidth=".45" opacity=".13" fill="none"/>
        </pattern>
        {branded && <mask id={id+"-logo"} maskUnits="userSpaceOnUse" {...mark} style={{ maskType: "alpha" }}>
          <image href={needleLogo.src} {...mark} />
        </mask>}
        <clipPath id={id+"-cut"}><path d={outline}/></clipPath>
      </defs>
      <g clipPath={`url(#${id}-cut)`}>
        <path d={outline} fill={hex}/><path d={outline} fill={`url(#${id}-fold)`}/>
        <path d="M84 159q14 34 17 120 0-96-10-130M315 159q-17 40-18 114-1-94 10-128M97 415q16-41 13-76 10 49-2 83M275 416q-9-28-7-50-9 36-3 54" fill="#000" opacity=".12"/>
        <g stroke={ink} strokeWidth="1.2" opacity=".21" fill="none">
          <path d="m59 80 27 77m253-77-25 77M15 148l48 33m321-34-47 35M80 405q55 11 119 5 63 6 120-8"/>
          <path d={front ? "M136 45q10 44 64 46 53-2 64-46" : "M136 45q16 24 64 23 48 1 64-23"} strokeWidth="4"/>
        </g>
        <path d={outline} fill={`url(#${id}-knit)`}/>
        {lines.map((line, i) => <text key={i} x={x} y={y + i * typeSize * .91} textAnchor="middle" fill={ink} fontFamily="Georgia, serif" fontWeight="600" fontSize={typeSize} letterSpacing={front ? 1 : -.7}>{line}</text>)}
        {branded && <rect {...mark} fill={ink} mask={`url(#${id}-logo)`} />}
      </g>
    </svg>
  );
}
