/**
 * Print studio model: layers live inside a print area and are measured in real
 * centimetres from the area's centre, so the same design drives the on-screen
 * mockup, the price and the DTF print file.
 */
import { site } from "@/content/site";
import { studio, type PrintArea, type StudioGarment, type StudioSide } from "@/content/studio";

type Base = {
  id: string;
  areaId: string;
  /** centre, in cm from the area's centre */
  x: number;
  y: number;
  /** degrees */
  rot: number;
};
export type TextLayer = Base & {
  kind: "text";
  text: string;
  font: string;
  /** font size in cm */
  size: number;
  color: string;
  outline: string | null;
  spacing: number;
  italic: boolean;
  /** arc in degrees: 0 = straight, + = arch (∩), − = smile (∪); 180 = semi-circle */
  curve?: number;
};
export type ImageLayer = Base & {
  kind: "image";
  /** width in cm */
  w: number;
  src: string;
  name: string;
  natW: number;
  natH: number;
  /** key into the studio's file store (the original upload) */
  fileKey: string;
};
export type GraphicLayer = Base & {
  kind: "graphic";
  w: number;
  graphic: string;
  color: string;
};
export type Layer = TextLayer | ImageLayer | GraphicLayer;

export const newId = () => Math.random().toString(36).slice(2, 10);

export const garmentById = (id: string) => studio.garments.find((g) => g.id === id) ?? studio.garments[0];
export const areaById = (g: StudioGarment, id: string) => g.areas.find((a) => a.id === id);
export const areasFor = (g: StudioGarment, side: StudioSide) => g.areas.filter((a) => a.side === side);
/** photo pixels per cm inside an area */
export const pxPerCm = (a: PrintArea) => (a.w / a.cmW + a.h / a.cmH) / 2;

// ── graphics ──────────────────────────────────────────────────────────────────
/** Ready-made artwork. Markup uses currentColor; viewBox is centred on 0,0. */
export const GRAPHICS: { id: string; name: string; viewBox: [number, number, number, number]; body: string; stroke?: boolean }[] = [
  {
    id: "needle",
    name: "Needle",
    viewBox: [-20, -36, 40, 72],
    body: '<path fill="currentColor" fill-rule="evenodd" d="M0-30c-2.6 0-4.2 2.1-4.1 5l1.1 32.6L0 30l3-22.4 1.1-32.6c.1-2.9-1.5-5-4.1-5zm0 2.5c.9 0 1.4 1 1.4 2.8v3.6c0 1.9-.5 2.8-1.4 2.8s-1.4-.9-1.4-2.8v-3.6c0-1.8.5-2.8 1.4-2.8z"/><path d="M0-23.5C.8-36 13-36 18-32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  },
  {
    id: "wordmark",
    name: "KINZA NOIR",
    viewBox: [0, 0, 170, 83],
    body: '<g fill="currentColor"><path d="M26 14h5v13.3L45.5 14h7.1L37 28.4 53.4 45h-7.1L32.7 31.4 31 33v12h-5z"/><path d="M74 14h4.9l17.3 22.8V14h4.8v31h-4.7L78.8 21.8V45H74z"/><path d="M108 14h24v3.6L114.4 40.4h17.8V45H107v-3.6l17.7-22.8H108z"/><path fill-rule="evenodd" d="M148.6 14h5.2l13 31h-5.5l-3.1-7.8h-14.4l-3.2 7.8h-5.1zm2.5 5.4-5.5 13.4h10.9z"/><path d="M2 50h4.2l16.6 22V50h4.1v30h-4.2L6.1 57.9V80H2z"/><path fill-rule="evenodd" d="M45.1 49.5c9 0 15.1 6.5 15.1 15.5s-6.1 15.5-15.1 15.5S30 74 30 65s6.1-15.5 15.1-15.5zm0 4.1c-6.4 0-10.7 4.7-10.7 11.4s4.3 11.4 10.7 11.4S55.8 71.7 55.8 65s-4.3-11.4-10.7-11.4z"/><path fill-rule="evenodd" d="M74 50h12.7c7.1 0 11.4 3.6 11.4 9.6 0 4.8-2.8 8.1-7.7 9.2L99.7 80h-5.4l-8.8-10.8h-7.1V80H74zm4.4 4v11.2h8.2c4.6 0 7.1-2 7.1-5.6S91.2 54 86.6 54z"/><path fill-rule="evenodd" d="M65.2 12.8c-2.1 0-3.4 1.7-3.3 4l.9 26.1 2.4 37.5 2.4-37.5.9-26.1c.1-2.3-1.2-4-3.3-4zm0 2c.7 0 1.1.8 1.1 2.2v2.9c0 1.5-.4 2.2-1.1 2.2s-1.1-.7-1.1-2.2V17c0-1.4.4-2.2 1.1-2.2z"/></g><path d="M65.2 18C65.8 7.8 75.5 2 85.2 3.3c3.2.4 5.4 1.3 7.9 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  },
  {
    id: "moth",
    name: "Moth",
    viewBox: [-50, -30, 100, 52],
    stroke: true,
    body: '<path d="M0 5C-7-12-28-26-46-23c4 17 13 31 34 33-13 8-23 4-29-1 2 13 16 20 30 9L0 8l11 10c14 11 28 4 30-9-6 5-16 9-29 1 21-2 30-16 34-33C28-26 7-12 0 5Z"/><path d="M0 18V-5m0 0q-3-11-10-15m10 15q3-11 10-15M-8 4l-27-19M8 4l27-19"/><ellipse cx="-22" cy="-5" rx="5" ry="3"/><ellipse cx="22" cy="-5" rx="5" ry="3"/>',
  },
  {
    id: "orbit",
    name: "Orbit",
    viewBox: [-44, -34, 88, 60],
    stroke: true,
    body: '<circle cx="0" cy="-5" r="17"/><ellipse cx="0" cy="-5" rx="39" ry="8" transform="rotate(-21 0 -5)"/><path d="m28-25 2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="currentColor" stroke="none"/>',
  },
  {
    id: "flower",
    name: "Marigold",
    viewBox: [-26, -36, 52, 66],
    stroke: true,
    body: '<g transform="translate(0 -11)">' + Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="-10" rx="5" ry="10" transform="rotate(${i * 36})"/>`).join("") + '<circle r="5.5" fill="currentColor"/></g><path d="M0 6q2 8-4 18m3-7q9-13 19-11-4 10-19 11m1-4q-10-9-17-6 5 7 16 8"/>',
  },
  {
    id: "metro",
    name: "Metro",
    viewBox: [-28, -32, 56, 62],
    stroke: true,
    body: '<rect x="-22" y="-27" width="44" height="42" rx="8"/><path d="M-15-20h30v16h-30zm15 0v16m-17 29 8-11m25 11-8-11m-19 6h20"/><circle cx="-12" cy="6" r="2.5" fill="currentColor"/><circle cx="12" cy="6" r="2.5" fill="currentColor"/>',
  },
  {
    id: "pennant",
    name: "Pennant",
    viewBox: [-38, -32, 70, 62],
    stroke: true,
    body: '<path d="m-16 23 4-50m0 3 41 9-42 15zm-17 4-11 0m13 7h-18m20 7h-12"/><path d="m-5-16 15 3-15 4z" fill="currentColor" stroke="none"/>',
  },
  {
    id: "rally",
    name: "Rally",
    viewBox: [-40, -28, 72, 52],
    stroke: true,
    body: '<circle cx="9" cy="-5" r="18"/><path d="M-3-19q18 5 25 26M-9-4q15 5 20 17M-17 2l-18 8m21 0-27 12m31-5-12 6"/>',
  },
  {
    id: "star",
    name: "Star",
    viewBox: [-30, -30, 60, 60],
    body: '<path fill="currentColor" d="M0-28 7-8l21 1L11 6l6 21L0 15-17 27l6-21-17-13 21-1z"/>',
  },
];
export const graphicById = (id: string) => GRAPHICS.find((g) => g.id === id) ?? GRAPHICS[0];
export const graphicAspect = (id: string) => {
  const [, , w, h] = graphicById(id).viewBox;
  return h / w;
};
export function graphicSvg(id: string, color: string) {
  const g = graphicById(id);
  const attrs = g.stroke ? ' fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"' : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.viewBox.join(" ")}" color="${color}"><g${attrs}>${g.body}</g></svg>`;
}
export const graphicDataUrl = (id: string, color: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(graphicSvg(id, color))}`;

// ── measuring ─────────────────────────────────────────────────────────────────
let measureCtx: CanvasRenderingContext2D | null = null;
export const fontById = (id: string) => studio.fonts.find((f) => f.id === id) ?? studio.fonts[0];
export const fontCss = (l: TextLayer, px: number) => `${l.italic ? "italic " : ""}${fontById(l.font).weight} ${px}px ${fontById(l.font).css}`;
export const LINE_H = 1.12;

export type Glyph = { ch: string; x: number; y: number; rot: number };

/** Curved text: each letter's position (cm, from the layer centre) and rotation (deg), plus the box size. */
export function curvedLayout(l: TextLayer): { w: number; h: number; glyphs: Glyph[] } {
  const text = l.text.replace(/\s*\n\s*/g, " ");
  const chars = [...text];
  let adv: number[];
  if (typeof document === "undefined") adv = chars.map(() => l.size * 0.6);
  else {
    measureCtx ??= document.createElement("canvas").getContext("2d");
    measureCtx!.font = fontCss(l, 100);
    adv = chars.map((ch) => (measureCtx!.measureText(ch).width / 100) * l.size + l.spacing * l.size);
  }
  const total = Math.max(0.01, adv.reduce((a, b) => a + b, 0));
  const theta = (Math.min(Math.abs(l.curve ?? 0), 359) * Math.PI) / 180;
  const R = total / theta;
  const half = theta / 2;
  const asc = l.size * 0.74;
  const desc = l.size * 0.24;
  const chord = half >= Math.PI / 2 ? 2 * R : 2 * R * Math.sin(half);
  const sag = R * (1 - Math.cos(half));
  const w = chord + l.size * 0.9;
  const h = sag + asc + desc;
  const up = (l.curve ?? 0) > 0;
  const apexY = up ? -h / 2 + asc : h / 2 - desc;
  const cy = up ? apexY + R : apexY - R;
  let s = 0;
  const glyphs = chars.map((ch, i) => {
    const phi = (s + adv[i] / 2) / R - half;
    s += adv[i];
    return { ch, x: R * Math.sin(phi), y: up ? cy - R * Math.cos(phi) : cy + R * Math.cos(phi), rot: ((up ? phi : -phi) * 180) / Math.PI };
  });
  return { w, h, glyphs };
}
export const isCurved = (l: Layer): l is TextLayer & { curve: number } => l.kind === "text" && Math.abs(l.curve ?? 0) >= 1;

/** Size of a layer in cm (width, height), before rotation. */
export function layerSize(l: Layer): { w: number; h: number } {
  if (l.kind === "image") return { w: l.w, h: (l.w * l.natH) / l.natW };
  if (l.kind === "graphic") return { w: l.w, h: l.w * graphicAspect(l.graphic) };
  if (isCurved(l)) {
    const { w, h } = curvedLayout(l);
    return { w, h };
  }
  const lines = l.text.split("\n");
  if (typeof document === "undefined") return { w: l.size * 0.6 * Math.max(...lines.map((s) => s.length)), h: l.size * LINE_H * lines.length };
  measureCtx ??= document.createElement("canvas").getContext("2d");
  const px = 100;
  measureCtx!.font = fontCss(l, px);
  const widest = Math.max(1, ...lines.map((s) => measureCtx!.measureText(s).width + Math.max(0, s.length - 1) * l.spacing * px));
  return { w: (widest / px) * l.size, h: l.size * LINE_H * lines.length };
}

/** Does the layer (rotated) poke outside its print area? */
export function overflows(l: Layer, a: PrintArea) {
  const { w, h } = layerSize(l);
  const r = (l.rot * Math.PI) / 180;
  const bw = Math.abs(w * Math.cos(r)) + Math.abs(h * Math.sin(r));
  const bh = Math.abs(w * Math.sin(r)) + Math.abs(h * Math.cos(r));
  const eps = 0.05;
  return Math.abs(l.x) + bw / 2 > a.cmW / 2 + eps || Math.abs(l.y) + bh / 2 > a.cmH / 2 + eps;
}

// ── print quality (DTF) ──────────────────────────────────────────────────────
export type Quality = { level: "good" | "fair" | "low"; dpi: number };
export function imageQuality(l: ImageLayer): Quality {
  const dpi = Math.round(l.natW / (l.w / 2.54));
  return { dpi, level: dpi >= studio.dtf.goodDpi ? "good" : dpi >= studio.dtf.minDpi ? "fair" : "low" };
}
export const textTooSmall = (l: TextLayer) => l.size * 0.7 < studio.dtf.minTextCm;

// ── price ─────────────────────────────────────────────────────────────────────
export type Quantities = Record<string, number>;
export function studioPrice(g: StudioGarment, layers: Layer[], qty: Quantities) {
  const used = g.areas.filter((a) => layers.some((l) => l.areaId === a.id));
  const printEach = used.reduce((s, a) => s + a.price, 0);
  const lines = g.sizes
    .filter((s) => (qty[s] ?? 0) > 0)
    .map((s) => {
      const unit = g.price + printEach + (studio.sizeExtra[s] ?? 0);
      return { size: s, qty: qty[s], unit, total: unit * qty[s] };
    });
  const pieces = lines.reduce((s, l) => s + l.qty, 0);
  const gross = lines.reduce((s, l) => s + l.total, 0);
  const tier = [...studio.bulk].reverse().find((b) => pieces >= b.from);
  const discount = tier ? Math.round((gross * tier.percent) / 100) : 0;
  const subtotal = gross - discount;
  const { flatFee, freeAbove } = site.shipping;
  const shipping = subtotal === 0 || (freeAbove > 0 && subtotal >= freeAbove) ? 0 : flatFee;
  return { used, printEach, lines, pieces, gross, tier, discount, subtotal, shipping, total: subtotal + shipping, each: g.price + printEach };
}
