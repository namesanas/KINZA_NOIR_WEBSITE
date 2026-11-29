"use client";

import { useState } from "react";
import { products } from "@/content/products";
import { whatsappUrl } from "@/lib/order";
import { TeeArt } from "./TeeArt";
import { Icon } from "./Icon";

const baseColours = products.find(product => product.slug === "noir-essential-tee")?.colors ?? products[0].colors;
const placements = ["Front chest", "Back"] as const;

export function CustomStudio() {
  const [colour, setColour] = useState(baseColours[0]);
  const [placement, setPlacement] = useState<typeof placements[number]>("Back");
  const [print, setPrint] = useState("");
  const [idea, setIdea] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [prepared, setPrepared] = useState(false);
  const preview = print.trim() || "YOUR PRINT";
  const message = ["Hi KINZA NOIR! I’d like a quote for a custom tee.", "", `Base: Oversized tee · ${colour.name}`, `Print placement: ${placement}`, `Quantity: ${quantity}`, print.trim() && `Print text: ${print.trim()}`, `Design brief: ${idea.trim()}`].filter(Boolean).join("\n");

  return (
    <div className="studio-layout">
      <figure className="live-preview">
        <div className="preview-heading"><span>Print preview</span><span>{placement}</span></div>
        <TeeArt hex={colour.hex} text={preview} side={placement === "Back" ? "back" : "front"} />
        <figcaption>{colour.name} oversized tee <span>Placement guide</span></figcaption>
      </figure>
      <form className="studio-form" onChange={() => setPrepared(false)} onSubmit={e => {
        e.preventDefault();
        if (!idea.trim()) {
          const field = e.currentTarget.querySelector("textarea");
          field?.setCustomValidity("Describe the print you have in mind.");
          field?.reportValidity();
          return;
        }
        setPrepared(true);
      }}>
        <fieldset><legend>Base colour <span>{colour.name}</span></legend><div className="swatches">{baseColours.map(c => (
          <button type="button" key={c.name} aria-label={c.name} aria-pressed={c.name === colour.name} className={`swatch ${colour.name === c.name ? "is-on" : ""}`} style={{ "--c": c.hex } as React.CSSProperties} onClick={() => { setColour(c); setPrepared(false); }}/>
        ))}</div></fieldset>
        <fieldset><legend>Print placement</legend><div className="sizes">{placements.map(p => <button key={p} type="button" className={`size ${p === placement ? "is-on" : ""}`} aria-pressed={p === placement} onClick={() => { setPlacement(p); setPrepared(false); }}>{p}</button>)}</div></fieldset>
        <div className="field"><label htmlFor="print-text">Print text <span>(optional)</span></label><input id="print-text" value={print} maxLength={24} onChange={e => setPrint(e.target.value)} placeholder="Your words on the tee" /></div>
        <div className="field"><label htmlFor="design-idea">Your design idea</label><textarea id="design-idea" rows={3} required value={idea} maxLength={1200} onChange={e => { e.target.setCustomValidity(""); setIdea(e.target.value); }} placeholder="Describe the artwork, colours or occasion." /></div>
        <div className="field quantity-field"><label htmlFor="studio-qty">Number of tees</label><input id="studio-qty" type="number" min="1" max="9999" step="1" required value={quantity} onChange={e => setQuantity(e.target.value)} /></div>
        {prepared ? <div className="brief-result" role="status"><strong>Your brief is ready.</strong><p>Send it to the studio. You can attach your reference artwork in the chat.</p><a className="btn btn--accent" href={whatsappUrl(message)} target="_blank" rel="noopener"><Icon name="whatsapp" />Open WhatsApp</a></div> : <button className="btn btn--accent" type="submit">Prepare my print brief</button>}
      </form>
    </div>
  );
}
