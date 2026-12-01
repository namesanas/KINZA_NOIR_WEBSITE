"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { studio, studioImage, type StudioSide } from "@/content/studio";
import { formatPrice } from "@/lib/catalog";
import {
  GRAPHICS,
  areasFor,
  garmentById,
  graphicAspect,
  graphicDataUrl,
  imageQuality,
  layerSize,
  newId,
  overflows,
  studioPrice,
  textTooSmall,
  type GraphicLayer,
  type ImageLayer,
  type Layer,
  type Quantities,
  type TextLayer,
} from "@/lib/studio";
import { Stage } from "./Stage";
import { StudioOrder } from "./StudioOrder";

const SAVE_KEY = "kinza-noir-studio-v1";
const ACCEPT = "image/png,image/jpeg,image/webp,image/svg+xml";

type History = { past: Layer[][]; present: Layer[]; future: Layer[][] };
type Action =
  | { type: "set"; layers: Layer[]; record?: boolean }
  | { type: "live"; layer: Layer }
  | { type: "commit"; before: Layer[] }
  | { type: "undo" }
  | { type: "redo" };

function reducer(h: History, a: Action): History {
  switch (a.type) {
    case "set":
      return a.record === false ? { ...h, present: a.layers } : { past: [...h.past.slice(-60), h.present], present: a.layers, future: [] };
    case "live":
      return { ...h, present: h.present.map((l) => (l.id === a.layer.id ? a.layer : l)) };
    case "commit":
      return a.before === h.present ? h : { past: [...h.past.slice(-60), a.before], present: h.present, future: [] };
    case "undo":
      return h.past.length ? { past: h.past.slice(0, -1), present: h.past[h.past.length - 1], future: [h.present, ...h.future] } : h;
    case "redo":
      return h.future.length ? { past: [...h.past, h.present], present: h.future[0], future: h.future.slice(1) } : h;
  }
}

export function StudioEditor() {
  const [garmentId, setGarmentId] = useState(studio.garments[0].id);
  const garment = garmentById(garmentId);
  const [colour, setColour] = useState(garment.colours[0].id);
  const [side, setSide] = useState<StudioSide>("front");
  const [areaId, setAreaId] = useState(garment.areas[0].id);
  const [hist, dispatch] = useReducer(reducer, { past: [], present: [], future: [] });
  const layers = hist.present;
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<"garment" | "design" | "order">("garment");
  const [qty, setQty] = useState<Quantities>({});
  const [notice, setNotice] = useState("");
  const files = useRef(new Map<string, File>());
  const dragStart = useRef<Layer[] | null>(null);
  const restored = useRef(false);

  const area = garment.areas.find((a) => a.id === areaId) ?? areasFor(garment, side)[0] ?? garment.areas[0];
  const sel = layers.find((l) => l.id === selected) ?? null;
  const price = useMemo(() => studioPrice(garment, layers, qty), [garment, layers, qty]);

  // ── restore & autosave (uploaded images can't be kept: browsers don't allow it) ──
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");
      if (s?.garmentId && studio.garments.some((g) => g.id === s.garmentId)) {
        const g = garmentById(s.garmentId);
        setGarmentId(g.id);
        setColour(g.colours.some((c) => c.id === s.colour) ? s.colour : g.colours[0].id);
        const kept = (s.layers as Layer[]).filter((l) => l.kind !== "image" && g.areas.some((a) => a.id === l.areaId));
        if (kept.length) {
          dispatch({ type: "set", layers: kept, record: false });
          setStep("design");
        }
        if (s.qty) setQty(s.qty);
      }
    } catch {}
    restored.current = true;
  }, []);
  useEffect(() => {
    if (!restored.current) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify({ garmentId, colour, qty, layers: layers.filter((l) => l.kind !== "image") }));
      } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [garmentId, colour, qty, layers]);

  // ── layer helpers ──
  const setLayers = useCallback((next: Layer[]) => dispatch({ type: "set", layers: next }), []);
  const update = useCallback(
    (l: Layer) => setLayers(layers.map((x) => (x.id === l.id ? l : x))),
    [layers, setLayers],
  );
  const add = (l: Layer) => {
    setLayers([...layers, l]);
    setSelected(l.id);
    setStep("design");
  };
  const remove = (id: string) => {
    setLayers(layers.filter((l) => l.id !== id));
    setSelected(null);
  };
  const duplicate = (l: Layer) => add({ ...l, id: newId(), x: l.x + 1, y: l.y + 1 });
  const reorder = (id: string, dir: -1 | 1) => {
    const i = layers.findIndex((l) => l.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= layers.length) return;
    const next = [...layers];
    [next[i], next[j]] = [next[j], next[i]];
    setLayers(next);
  };

  function chooseGarment(id: string) {
    const g = garmentById(id);
    setGarmentId(id);
    if (!g.colours.some((c) => c.id === colour)) setColour(g.colours[0].id);
    // keep layers whose area also exists on the new garment
    const kept = layers.filter((l) => g.areas.some((a) => a.id === l.areaId));
    if (kept.length !== layers.length) {
      setNotice(`${layers.length - kept.length} design element(s) were removed: the ${g.name.toLowerCase()} has no matching print area.`);
    }
    setLayers(kept);
    setQty((q) => Object.fromEntries(Object.entries(q).filter(([s]) => g.sizes.includes(s))));
    const a = g.areas.find((x) => x.id === areaId) ?? g.areas[0];
    setAreaId(a.id);
    setSide(a.side);
  }

  function chooseArea(id: string) {
    const a = garment.areas.find((x) => x.id === id)!;
    setAreaId(id);
    setSide(a.side);
  }

  function addText() {
    const a = area;
    add({ kind: "text", id: newId(), areaId: a.id, x: 0, y: 0, rot: 0, text: "YOUR TEXT", font: studio.fonts[0].id, size: Math.max(1, Math.min(4, a.cmW / 7)), color: defaultInk(), outline: null, spacing: 0.02, italic: false });
  }
  function addGraphic(id: string) {
    const a = area;
    const w = Math.min(a.cmW * 0.6, (a.cmH * 0.6) / graphicAspect(id));
    add({ kind: "graphic", id: newId(), areaId: a.id, x: 0, y: 0, rot: 0, w, graphic: id, color: defaultInk() });
  }
  async function addImage(file: File) {
    setNotice("");
    if (file.size > studio.dtf.maxFileMb * 1024 * 1024) return setNotice(`That file is over ${studio.dtf.maxFileMb} MB. Please use a smaller one.`);
    if (!ACCEPT.split(",").includes(file.type)) return setNotice("Use a PNG, JPG, WebP or SVG image.");
    const src = URL.createObjectURL(file);
    const im = new Image();
    im.src = src;
    try {
      await im.decode();
    } catch {
      return setNotice("We couldn't open that image. Try saving it as PNG or JPG.");
    }
    const isSvg = file.type === "image/svg+xml";
    const natW = isSvg ? 4000 : im.naturalWidth || 1000; // vectors print sharp at any size
    const natH = isSvg ? Math.round(4000 * ((im.naturalHeight || 1) / (im.naturalWidth || 1))) : im.naturalHeight || 1000;
    const a = area;
    const w = Math.min(a.cmW * 0.85, a.cmH * 0.85 * (natW / natH));
    const key = newId();
    files.current.set(key, file);
    add({ kind: "image", id: newId(), areaId: a.id, x: 0, y: 0, rot: 0, w, src, name: file.name, natW, natH, fileKey: key });
  }
  const defaultInk = () => {
    const c = garment.colours.find((x) => x.id === colour)!.hex;
    const v = parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16);
    return v > 380 ? "#111111" : "#f3e3c4";
  };

  // ── keyboard: delete, nudge, undo/redo ──
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        dispatch({ type: e.shiftKey ? "redo" : "undo" });
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        dispatch({ type: "redo" });
        return;
      }
      if (!sel) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        remove(sel.id);
      }
      const step = e.shiftKey ? 1 : 0.2;
      const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (moves[e.key]) {
        e.preventDefault();
        update({ ...sel, x: sel.x + moves[e.key][0], y: sel.y + moves[e.key][1] });
      }
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const warnings = layers.flatMap((l) => {
    const a = garment.areas.find((x) => x.id === l.areaId)!;
    const out: { id: string; text: string }[] = [];
    if (overflows(l, a)) out.push({ id: l.id, text: `${labelOf(l)} goes past the ${a.label.toLowerCase()} print area; the edge will be cut off.` });
    if (l.kind === "image") {
      const q = imageQuality(l);
      if (q.level === "low") out.push({ id: l.id, text: `${l.name} is low resolution at this size (${q.dpi} dpi). Make it smaller or upload a bigger file.` });
    }
    if (l.kind === "text" && textTooSmall(l)) out.push({ id: l.id, text: `"${l.text.split("\n")[0]}" is very small and may be hard to read once printed.` });
    return out;
  });

  const colourObj = garment.colours.find((c) => c.id === colour)!;
  const sideLayers = layers.filter((l) => garment.areas.find((a) => a.id === l.areaId)?.side === side);

  return (
    <div className={`studio studio--${step}`}>
      <div className="studio__stage">
        <div className="studio__stage-bar">
          <div className="seg" role="group" aria-label="View">
            {(["front", "back"] as const).map((s) => (
              <button key={s} type="button" className={side === s ? "is-on" : ""} aria-pressed={side === s} onClick={() => { setSide(s); setSelected(null); const first = areasFor(garment, s)[0]; if (first && area.side !== s) setAreaId(first.id); }}>
                {s === "front" ? "Front" : "Back"}
                {layers.some((l) => garment.areas.find((a) => a.id === l.areaId)?.side === s) && <i className="dot" aria-label="has design" />}
              </button>
            ))}
          </div>
          <div className="studio__history">
            <button type="button" className="icon-text" onClick={() => dispatch({ type: "undo" })} disabled={!hist.past.length} aria-label="Undo">↶ Undo</button>
            <button type="button" className="icon-text" onClick={() => dispatch({ type: "redo" })} disabled={!hist.future.length} aria-label="Redo">↷ Redo</button>
          </div>
        </div>
        <Stage
          garment={garment}
          colour={colour}
          side={side}
          layers={layers}
          selected={selected}
          activeArea={area.id}
          guides={step !== "order"}
          onSelect={setSelected}
          onSelectArea={(id) => { chooseArea(id); setStep("design"); }}
          onChange={(l) => {
            dragStart.current ??= layers;
            dispatch({ type: "live", layer: l });
          }}
          onCommit={() => {
            if (dragStart.current) dispatch({ type: "commit", before: dragStart.current });
            dragStart.current = null;
          }}
        />
        <p className="studio__caption">
          {garment.name} · {colourObj.name} · {side === "front" ? "Front" : "Back"}
          {sideLayers.length === 0 && <span> · tap a dotted area, then add text, an image or a graphic</span>}
        </p>
      </div>

      <div className="studio__panel">
        <nav className="studio__steps" aria-label="Studio steps">
          {(
            [
              ["garment", "1 · Piece"],
              ["design", "2 · Design"],
              ["order", "3 · Sizes & order"],
            ] as const
          ).map(([k, label]) => (
            <button key={k} type="button" className={step === k ? "is-on" : ""} aria-current={step === k ? "step" : undefined} onClick={() => setStep(k)}>
              {label}
            </button>
          ))}
        </nav>

        {step === "garment" && (
          <section className="studio__section">
            <h3 className="studio__h">Choose your piece</h3>
            <div className="garments">
              {studio.garments.map((g) => (
                <button key={g.id} type="button" className={`garment ${g.id === garmentId ? "is-on" : ""}`} aria-pressed={g.id === garmentId} onClick={() => chooseGarment(g.id)}>
                  <img src={studioImage(g.id, g.colours[0].id, "front")} alt="" loading="lazy" />
                  <span className="garment__name">{g.name}</span>
                  <span className="garment__price">from {formatPrice(g.price)}</span>
                </button>
              ))}
            </div>
            <p className="muted small">{garment.blurb}</p>
            <h3 className="studio__h">
              Colour <span className="muted">{colourObj.name}</span>
            </h3>
            <div className="swatches">
              {garment.colours.map((c) => (
                <button key={c.id} type="button" aria-label={c.name} aria-pressed={c.id === colour} className={`swatch ${c.id === colour ? "is-on" : ""}`} style={{ "--c": c.hex } as React.CSSProperties} onClick={() => setColour(c.id)} />
              ))}
            </div>
            <button type="button" className="btn btn--dark btn--block" onClick={() => setStep("design")}>
              Start designing
            </button>
          </section>
        )}

        {step === "design" && (
          <section className="studio__section">
            <h3 className="studio__h">Where to print</h3>
            <div className="area-chips">
              {garment.areas.map((a) => (
                <button key={a.id} type="button" className={`area-chip ${a.id === area.id ? "is-on" : ""}`} aria-pressed={a.id === area.id} onClick={() => chooseArea(a.id)}>
                  {a.label}
                  <small>
                    {a.cmW}×{a.cmH} cm · +{formatPrice(a.price)}
                  </small>
                  {layers.some((l) => l.areaId === a.id) && <i className="dot" aria-label="has design" />}
                </button>
              ))}
            </div>

            <h3 className="studio__h">Add to {area.label.toLowerCase()}</h3>
            <div className="tools">
              <button type="button" className="tool" onClick={addText}>
                <span className="tool__icon" aria-hidden>Aa</span>Text
              </button>
              <label className="tool">
                <span className="tool__icon" aria-hidden>↑</span>Upload image
                <input type="file" accept={ACCEPT} hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void addImage(f); e.target.value = ""; }} />
              </label>
            </div>
            <details className="graphics-drawer">
              <summary>Graphics</summary>
              <div className="graphics">
                {GRAPHICS.map((g) => (
                  <button key={g.id} type="button" className="graphic" onClick={() => addGraphic(g.id)} title={g.name}>
                    <img src={graphicDataUrl(g.id, "#201d19")} alt={g.name} />
                  </button>
                ))}
              </div>
            </details>
            {notice && (
              <p className="form__error" role="alert">
                {notice}
              </p>
            )}

            {sel ? <LayerProps layer={sel} onChange={update} onRemove={() => remove(sel.id)} onDuplicate={() => duplicate(sel)} areaW={garment.areas.find((a) => a.id === sel.areaId)!.cmW} areaH={garment.areas.find((a) => a.id === sel.areaId)!.cmH} /> : layers.length > 0 && <p className="muted small">Tap something on the garment to edit it. Drag to move, use the corners to resize and the round handle to rotate.</p>}

            {layers.length > 0 && (
              <>
                <h3 className="studio__h">Layers</h3>
                <ol className="layers">
                  {[...layers].reverse().map((l) => {
                    const a = garment.areas.find((x) => x.id === l.areaId)!;
                    return (
                      <li key={l.id} className={l.id === selected ? "is-on" : ""}>
                        <button type="button" className="layers__name" onClick={() => { setSelected(l.id); setSide(a.side); setAreaId(a.id); }}>
                          {labelOf(l)} <small>{a.label}</small>
                        </button>
                        <button type="button" aria-label="Move up" onClick={() => reorder(l.id, 1)}>▲</button>
                        <button type="button" aria-label="Move down" onClick={() => reorder(l.id, -1)}>▼</button>
                        <button type="button" aria-label="Delete" onClick={() => remove(l.id)}>✕</button>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}

            {warnings.length > 0 && (
              <ul className="warnings" aria-live="polite">
                {warnings.map((w, i) => (
                  <li key={i}>
                    <button type="button" onClick={() => setSelected(w.id)}>{w.text}</button>
                  </li>
                ))}
              </ul>
            )}

            <div className="studio__total">
              <span>
                Each piece from <strong>{formatPrice(price.each)}</strong>
              </span>
              <span className="muted small">
                {garment.name} {formatPrice(garment.price)}
                {price.used.map((a) => ` + ${a.label.toLowerCase()} ${formatPrice(a.price)}`).join("")}
              </span>
            </div>
            <button type="button" className="btn btn--dark btn--block" disabled={!layers.length} onClick={() => setStep("order")}>
              Choose sizes
            </button>
            <details className="dtf-notes">
              <summary>Printing notes ({studio.method})</summary>
              <ul>
                {studio.dtf.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
                <li>For sharp results, images need about {studio.dtf.goodDpi} dpi at the printed size. We'll warn you if one is too small.</li>
              </ul>
            </details>
          </section>
        )}

        {step === "order" && (
          <StudioOrder
            garment={garment}
            colour={colourObj}
            layers={layers}
            qty={qty}
            setQty={setQty}
            price={price}
            files={files.current}
            warnings={warnings.length}
            onBack={() => setStep("design")}
          />
        )}
      </div>
    </div>
  );
}

function labelOf(l: Layer) {
  if (l.kind === "text") return `“${l.text.split("\n")[0].slice(0, 18) || "Text"}”`;
  if (l.kind === "image") return l.name.length > 22 ? l.name.slice(0, 20) + "…" : l.name;
  return GRAPHICS.find((g) => g.id === l.graphic)?.name ?? "Graphic";
}

function LayerProps({ layer: l, onChange, onRemove, onDuplicate, areaW, areaH }: { layer: Layer; onChange: (l: Layer) => void; onRemove: () => void; onDuplicate: () => void; areaW: number; areaH: number }) {
  const { w, h } = layerSize(l);
  return (
    <div className="props">
      <div className="props__head">
        <strong>{l.kind === "text" ? "Text" : l.kind === "image" ? "Image" : "Graphic"}</strong>
        <span className="muted small">
          {w.toFixed(1)} × {h.toFixed(1)} cm
        </span>
      </div>
      {l.kind === "text" && <TextProps l={l} onChange={onChange} areaW={areaW} areaH={areaH} />}
      {l.kind === "graphic" && <InkPicker value={l.color} onChange={(color) => onChange({ ...(l as GraphicLayer), color })} />}
      {l.kind === "image" && <ImageInfo l={l} />}
      <div className="props__row">
        <label>
          Size
          <input
            type="range"
            min={l.kind === "text" ? 0.4 : 1}
            max={l.kind === "text" ? 20 : areaW * 1.5}
            step={0.1}
            value={l.kind === "text" ? l.size : l.w}
            onChange={(e) => onChange(l.kind === "text" ? { ...l, size: +e.target.value } : { ...l, w: +e.target.value })}
          />
        </label>
        <label>
          Rotate
          <input type="range" min={-180} max={180} step={1} value={l.rot} onChange={(e) => onChange({ ...l, rot: +e.target.value })} />
        </label>
      </div>
      <div className="props__actions">
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => onChange({ ...l, x: 0 })}>Centre</button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => onChange({ ...l, rot: 0 })}>Straighten</button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={onDuplicate}>Duplicate</button>
        <button type="button" className="btn btn--sm btn--ghost danger" onClick={onRemove}>Delete</button>
      </div>
    </div>
  );
}

/** Shrink text so it fits inside the print area (curving a long line makes a big arc). */
function fitText(l: TextLayer, areaW: number, areaH: number, centre = false): TextLayer {
  const { w, h } = layerSize(l);
  const f = Math.min(1, (areaW * 0.92) / w, (areaH * 0.92) / h);
  return { ...l, size: Math.max(0.4, +(l.size * f).toFixed(2)), ...(centre ? { x: 0, y: 0 } : {}) };
}

function TextProps({ l, onChange, areaW, areaH }: { l: TextLayer; onChange: (l: Layer) => void; areaW: number; areaH: number }) {
  return (
    <>
      <div className="field">
        <label htmlFor="st-text">Your text</label>
        <textarea id="st-text" rows={2} maxLength={120} value={l.text} onChange={(e) => onChange({ ...l, text: e.target.value })} />
      </div>
      <div className="props__row">
        <label>
          Font
          <select value={l.font} onChange={(e) => onChange({ ...l, font: e.target.value })}>
            {studio.fonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Spacing
          <input type="range" min={-0.05} max={0.4} step={0.01} value={l.spacing} onChange={(e) => onChange({ ...l, spacing: +e.target.value })} />
        </label>
      </div>
      <div className="curve">
        <label>
          Curve <span className="muted">{l.curve ? `${Math.abs(l.curve)}° ${l.curve > 0 ? "arch" : "smile"}` : "straight"}</span>
          <input type="range" min={-360} max={360} step={5} value={l.curve ?? 0} onChange={(e) => onChange(fitText({ ...l, curve: +e.target.value }, areaW, areaH))} />
        </label>
        <div className="curve__presets" role="group" aria-label="Curve presets">
          {(
            [
              [0, "Straight"],
              [120, "Arch ∩"],
              [180, "Half circle"],
              [-120, "Smile ∪"],
              [355, "Circle"],
            ] as const
          ).map(([v, label]) => (
            <button key={v} type="button" className={(l.curve ?? 0) === v ? "is-on" : ""} aria-pressed={(l.curve ?? 0) === v} onClick={() => onChange(fitText({ ...l, curve: v }, areaW, areaH, true))}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <InkPicker value={l.color} onChange={(color) => onChange({ ...l, color })} />
      <div className="props__row props__row--checks">
        <label className="check">
          <input type="checkbox" checked={l.italic} onChange={(e) => onChange({ ...l, italic: e.target.checked })} /> Italic
        </label>
        <label className="check">
          <input type="checkbox" checked={Boolean(l.outline)} onChange={(e) => onChange({ ...l, outline: e.target.checked ? (l.color === "#111111" ? "#ffffff" : "#111111") : null })} /> Outline
        </label>
        {l.outline && <input type="color" aria-label="Outline colour" value={l.outline} onChange={(e) => onChange({ ...l, outline: e.target.value })} />}
      </div>
    </>
  );
}

function InkPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div className="inks" role="group" aria-label="Ink colour">
      {studio.inks.map((c) => (
        <button key={c} type="button" aria-label={c} aria-pressed={c === value} className={`swatch swatch--sm ${c === value ? "is-on" : ""}`} style={{ "--c": c } as React.CSSProperties} onClick={() => onChange(c)} />
      ))}
      <label className="ink-custom" title="Any colour">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Pick any colour" />
      </label>
    </div>
  );
}

function ImageInfo({ l }: { l: ImageLayer }) {
  const q = imageQuality(l);
  const text = { good: "Sharp at this size", fair: "OK at this size, a bit soft up close", low: "Too small for this size: it will print blurry" }[q.level];
  return (
    <p className={`quality quality--${q.level}`}>
      <i aria-hidden /> {text} <span className="muted">({q.dpi} dpi)</span>
    </p>
  );
}
