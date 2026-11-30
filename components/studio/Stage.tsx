"use client";

import { useRef } from "react";
import { studioImage, type PrintArea, type StudioGarment, type StudioSide } from "@/content/studio";
import { LINE_H, curvedLayout, fontById, graphicById, isCurved, layerSize, overflows, pxPerCm, type Layer } from "@/lib/studio";

type Drag =
  | { mode: "move"; id: string; start: { x: number; y: number }; orig: { x: number; y: number } }
  | { mode: "scale"; id: string; centre: { x: number; y: number }; startDist: number; orig: Layer }
  | { mode: "rotate"; id: string; centre: { x: number; y: number }; startAngle: number; orig: number };

export function Stage({
  garment,
  colour,
  side,
  layers,
  selected,
  activeArea,
  onSelect,
  onSelectArea,
  onChange,
  onCommit,
  guides,
}: {
  garment: StudioGarment;
  colour: string;
  side: StudioSide;
  layers: Layer[];
  selected: string | null;
  activeArea: string | null;
  onSelect: (id: string | null) => void;
  onSelectArea: (id: string) => void;
  /** live update while dragging (not recorded in history) */
  onChange: (l: Layer) => void;
  /** drag finished: record in history */
  onCommit: () => void;
  guides: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<Drag | null>(null);
  const areas = garment.areas.filter((a) => a.side === side);

  const toSvg = (e: { clientX: number; clientY: number }) => {
    const m = svg.current!.getScreenCTM()!.inverse();
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return { x: p.x, y: p.y };
  };
  const areaOf = (l: Layer) => garment.areas.find((a) => a.id === l.areaId)!;
  const centreOf = (l: Layer) => {
    const a = areaOf(l);
    const k = pxPerCm(a);
    return { x: a.x + a.w / 2 + l.x * k, y: a.y + a.h / 2 + l.y * k };
  };

  function start(e: React.PointerEvent, l: Layer, mode: Drag["mode"]) {
    e.stopPropagation();
    e.preventDefault();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    onSelect(l.id);
    const p = toSvg(e);
    const c = centreOf(l);
    if (mode === "move") drag.current = { mode, id: l.id, start: p, orig: { x: l.x, y: l.y } };
    if (mode === "scale") drag.current = { mode, id: l.id, centre: c, startDist: Math.hypot(p.x - c.x, p.y - c.y), orig: l };
    if (mode === "rotate") drag.current = { mode, id: l.id, centre: c, startAngle: Math.atan2(p.y - c.y, p.x - c.x), orig: l.rot };
  }

  function move(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const l = layers.find((x) => x.id === d.id);
    if (!l) return;
    const a = areaOf(l);
    const k = pxPerCm(a);
    const p = toSvg(e);
    if (d.mode === "move") {
      let x = d.orig.x + (p.x - d.start.x) / k;
      let y = d.orig.y + (p.y - d.start.y) / k;
      // gentle snap to the area's centre lines
      if (Math.abs(x) < 0.4) x = 0;
      if (Math.abs(y) < 0.4) y = 0;
      onChange({ ...l, x, y });
    } else if (d.mode === "scale") {
      const f = Math.max(0.1, Math.hypot(p.x - d.centre.x, p.y - d.centre.y) / Math.max(d.startDist, 1));
      const o = d.orig;
      if (o.kind === "text") onChange({ ...(l as typeof o), size: Math.max(0.4, Math.min(40, o.size * f)) });
      else onChange({ ...(l as typeof o), w: Math.max(1, Math.min(a.cmW * 2, o.w * f)) });
    } else {
      let deg = d.orig + ((Math.atan2(p.y - d.centre.y, p.x - d.centre.x) - d.startAngle) * 180) / Math.PI;
      deg = ((deg % 360) + 540) % 360 - 180;
      for (const s of [-180, -90, 0, 90, 180]) if (Math.abs(deg - s) < 4) deg = s;
      onChange({ ...l, rot: Math.round(deg) });
    }
  }

  function end() {
    if (drag.current) {
      drag.current = null;
      onCommit();
    }
  }

  const sel = layers.find((l) => l.id === selected);

  return (
    <svg
      ref={svg}
      className="stage"
      viewBox="0 0 800 1000"
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerDown={() => onSelect(null)}
      role="img"
      aria-label={`${garment.name} ${side} preview`}
    >
      <image href={studioImage(garment.id, colour, side)} x="0" y="0" width="800" height="1000" />
      <defs>
        {areas.map((a) => (
          <clipPath key={a.id} id={`clip-${a.id}`}>
            <rect x={a.x} y={a.y} width={a.w} height={a.h} />
          </clipPath>
        ))}
      </defs>

      {guides &&
        areas.map((a) => (
          <g key={a.id} className={`stage__area ${activeArea === a.id ? "is-active" : ""}`} onPointerDown={(e) => { e.stopPropagation(); onSelectArea(a.id); onSelect(null); }}>
            <rect x={a.x} y={a.y} width={a.w} height={a.h} />
            <text x={a.x + 4} y={a.y - 5}>{a.label}</text>
          </g>
        ))}

      {areas.map((a) => (
        <g key={a.id} clipPath={`url(#clip-${a.id})`}>
          {layers.filter((l) => l.areaId === a.id).map((l) => (
            <LayerView key={l.id} layer={l} area={a} onPointerDown={(e) => start(e, l, "move")} />
          ))}
        </g>
      ))}

      {sel && areas.some((a) => a.id === sel.areaId) && <Selection layer={sel} area={areaOf(sel)} onStart={(e, mode) => start(e, sel, mode)} />}
    </svg>
  );
}

function LayerView({ layer: l, area: a, onPointerDown }: { layer: Layer; area: PrintArea; onPointerDown: (e: React.PointerEvent) => void }) {
  const k = pxPerCm(a);
  const { w, h } = layerSize(l);
  const cx = a.x + a.w / 2 + l.x * k;
  const cy = a.y + a.h / 2 + l.y * k;
  const W = w * k;
  const H = h * k;
  let body: React.ReactNode;
  if (l.kind === "image") {
    body = <image href={l.src} x={-W / 2} y={-H / 2} width={W} height={H} preserveAspectRatio="none" />;
  } else if (l.kind === "graphic") {
    const g = graphicById(l.graphic);
    const strokeAttrs = g.stroke ? { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const } : {};
    body = (
      <svg x={-W / 2} y={-H / 2} width={W} height={H} viewBox={g.viewBox.join(" ")} color={l.color} overflow="visible">
        <g {...strokeAttrs} dangerouslySetInnerHTML={{ __html: g.body }} />
      </svg>
    );
  } else if (isCurved(l)) {
    const px = l.size * k;
    const f = fontById(l.font);
    body = (
      <g
        fontFamily={f.css}
        fontWeight={f.weight}
        fontStyle={l.italic ? "italic" : "normal"}
        fontSize={px}
        fill={l.color}
        stroke={l.outline ?? undefined}
        strokeWidth={l.outline ? Math.max(0.6, px * 0.08) : undefined}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {curvedLayout(l).glyphs.map((g, i) => (
          <text key={i} textAnchor="middle" transform={`translate(${g.x * k} ${g.y * k}) rotate(${g.rot})`}>
            {g.ch}
          </text>
        ))}
      </g>
    );
  } else {
    const px = l.size * k;
    const lines = l.text.split("\n");
    const f = fontById(l.font);
    body = (
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={f.css}
        fontWeight={f.weight}
        fontStyle={l.italic ? "italic" : "normal"}
        fontSize={px}
        letterSpacing={l.spacing * px}
        fill={l.color}
        stroke={l.outline ?? undefined}
        strokeWidth={l.outline ? Math.max(0.6, px * 0.08) : undefined}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {lines.map((s, i) => (
          <tspan key={i} x={0} y={(i - (lines.length - 1) / 2) * px * LINE_H}>
            {s || " "}
          </tspan>
        ))}
      </text>
    );
  }
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${l.rot})`} onPointerDown={onPointerDown} className="stage__layer">
      <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="transparent" />
      {body}
    </g>
  );
}

function Selection({ layer: l, area: a, onStart }: { layer: Layer; area: PrintArea; onStart: (e: React.PointerEvent, mode: "move" | "scale" | "rotate") => void }) {
  const k = pxPerCm(a);
  const { w, h } = layerSize(l);
  const cx = a.x + a.w / 2 + l.x * k;
  const cy = a.y + a.h / 2 + l.y * k;
  const W = w * k;
  const H = h * k;
  const out = overflows(l, a);
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${l.rot})`} className={`stage__sel ${out ? "is-out" : ""}`}>
      <rect x={-W / 2 - 3} y={-H / 2 - 3} width={W + 6} height={H + 6} onPointerDown={(e) => onStart(e, "move")} />
      <line x1={0} y1={-H / 2 - 3} x2={0} y2={-H / 2 - 22} />
      <circle className="stage__rot" cx={0} cy={-H / 2 - 26} r={7} onPointerDown={(e) => onStart(e, "rotate")}>
        <title>Rotate</title>
      </circle>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => (
        <rect key={`${sx}${sy}`} className="stage__handle" x={sx * (W / 2 + 3) - 6} y={sy * (H / 2 + 3) - 6} width={12} height={12} onPointerDown={(e) => onStart(e, "scale")}>
          <title>Resize</title>
        </rect>
      ))}
    </g>
  );
}
