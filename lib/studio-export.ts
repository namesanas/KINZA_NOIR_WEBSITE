/**
 * Turns a studio design into files:
 *  • a mockup per side (the garment photo with the design on it), for the customer and HQ
 *  • a print file per used area: transparent PNG at real size for DTF production
 */
import { studioImage, type PrintArea, type StudioGarment, type StudioSide } from "@/content/studio";
import { LINE_H, curvedLayout, fontCss, graphicDataUrl, isCurved, layerSize, pxPerCm, type Layer } from "./studio";

const imgCache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string): Promise<HTMLImageElement> {
  if (!imgCache.has(src)) {
    imgCache.set(
      src,
      new Promise((resolve, reject) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => resolve(im);
        im.onerror = () => {
          imgCache.delete(src);
          reject(new Error("image"));
        };
        im.src = src;
      }),
    );
  }
  return imgCache.get(src)!;
}

/** Draw one layer centred on the current origin, with `pxCm` pixels per centimetre. */
async function drawLayer(ctx: CanvasRenderingContext2D, l: Layer, pxCm: number) {
  const { w, h } = layerSize(l);
  const W = w * pxCm;
  const H = h * pxCm;
  if (l.kind === "image") {
    ctx.drawImage(await loadImage(l.src), -W / 2, -H / 2, W, H);
  } else if (l.kind === "graphic") {
    ctx.drawImage(await loadImage(graphicDataUrl(l.graphic, l.color)), -W / 2, -H / 2, W, H);
  } else if (isCurved(l)) {
    // curved text: letter by letter along the arc (same layout as the on-screen preview)
    const px = l.size * pxCm;
    ctx.font = fontCss(l, px);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    for (const g of curvedLayout(l).glyphs) {
      ctx.save();
      ctx.translate(g.x * pxCm, g.y * pxCm);
      ctx.rotate((g.rot * Math.PI) / 180);
      if (l.outline) {
        ctx.lineWidth = Math.max(1, px * 0.08);
        ctx.lineJoin = "round";
        ctx.strokeStyle = l.outline;
        ctx.strokeText(g.ch, 0, 0);
      }
      ctx.fillStyle = l.color;
      ctx.fillText(g.ch, 0, 0);
      ctx.restore();
    }
  } else {
    const px = l.size * pxCm;
    ctx.font = fontCss(l, px);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${l.spacing * px}px`;
    const lines = l.text.split("\n");
    lines.forEach((line, i) => {
      const y = (i - (lines.length - 1) / 2) * px * LINE_H;
      if (l.outline) {
        ctx.lineWidth = Math.max(1, px * 0.08);
        ctx.lineJoin = "round";
        ctx.strokeStyle = l.outline;
        ctx.strokeText(line, 0, y);
      }
      ctx.fillStyle = l.color;
      ctx.fillText(line, 0, y);
    });
  }
}

async function drawLayersInArea(ctx: CanvasRenderingContext2D, layers: Layer[], area: PrintArea, origin: { x: number; y: number }, pxCm: number) {
  for (const l of layers.filter((x) => x.areaId === area.id)) {
    ctx.save();
    ctx.translate(origin.x + l.x * pxCm, origin.y + l.y * pxCm);
    ctx.rotate((l.rot * Math.PI) / 180);
    await drawLayer(ctx, l, pxCm);
    ctx.restore();
  }
}

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("export"))), type, q));

/** The garment photo with the design, at 2× (1600 × 2000). */
export async function renderMockup(g: StudioGarment, colour: string, side: StudioSide, layers: Layer[]): Promise<Blob> {
  await document.fonts?.ready;
  const k = 2;
  const c = document.createElement("canvas");
  c.width = 800 * k;
  c.height = 1000 * k;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(await loadImage(studioImage(g.id, colour, side)), 0, 0, c.width, c.height);
  for (const a of g.areas.filter((x) => x.side === side)) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(a.x * k, a.y * k, a.w * k, a.h * k);
    ctx.clip();
    await drawLayersInArea(ctx, layers, a, { x: (a.x + a.w / 2) * k, y: (a.y + a.h / 2) * k }, pxPerCm(a) * k);
    ctx.restore();
  }
  return toBlob(c, "image/jpeg", 0.9);
}

/** Transparent PNG at the area's real size, for the DTF printer. */
export async function renderPrintFile(area: PrintArea, layers: Layer[], dpi = 200): Promise<Blob> {
  await document.fonts?.ready;
  const pxCm = dpi / 2.54;
  const c = document.createElement("canvas");
  c.width = Math.round(area.cmW * pxCm);
  c.height = Math.round(area.cmH * pxCm);
  const ctx = c.getContext("2d")!;
  await drawLayersInArea(ctx, layers, area, { x: c.width / 2, y: c.height / 2 }, pxCm);
  return toBlob(c, "image/png");
}
