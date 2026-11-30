import type { CustomPrint } from "@/lib/types";

const motifs = {
  orbit: <><circle cx="0" cy="-5" r="17" /><ellipse cx="0" cy="-5" rx="39" ry="8" transform="rotate(-21 0 -5)" /><path d="m28-25 2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="currentColor" stroke="none" /></>,
  flower: <><g transform="translate(0 -11)">{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="0" cy="-10" rx="5" ry="10" transform={`rotate(${i * 36})`} />)}<circle r="5.5" fill="currentColor" /></g><path d="M0 6q2 8-4 18m3-7q9-13 19-11-4 10-19 11m1-4q-10-9-17-6 5 7 16 8" /></>,
  metro: <><rect x="-22" y="-27" width="44" height="42" rx="8" /><path d="M-15-20h30v16h-30zm15 0v16m-17 29 8-11m25 11-8-11m-19 6h20" /><circle cx="-12" cy="6" r="2.5" fill="currentColor" /><circle cx="12" cy="6" r="2.5" fill="currentColor" /></>,
  pennant: <><path d="m-16 23 4-50m0 3 41 9-42 15zm-17 4-11 0m13 7h-18m20 7h-12" /><path d="m-5-16 15 3-15 4z" fill="currentColor" stroke="none" /></>,
  rally: <><circle cx="9" cy="-5" r="18" /><path d="M-3-19q18 5 25 26M-9-4q15 5 20 17M-17 2l-18 8m21 0-27 12m31-5-12 6" /></>,
  moth: <><path d="M0 5C-7-12-28-26-46-23c4 17 13 31 34 33-13 8-23 4-29-1 2 13 16 20 30 9L0 8l11 10c14 11 28 4 30-9-6 5-16 9-29 1 21-2 30-16 34-33C28-26 7-12 0 5Z" /><path d="M0 18V-5m0 0q-3-11-10-15m10 15q3-11 10-15M-8 4l-27-19M8 4l27-19" /><ellipse cx="-22" cy="-5" rx="5" ry="3" /><ellipse cx="22" cy="-5" rx="5" ry="3" /></>,
};

function lettering(text: string) {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return words;
  const target = text.trim().length / 2;
  let split = 1;
  for (let i = 2; i < words.length; i++) {
    if (Math.abs(words.slice(0, i).join(" ").length - target) < Math.abs(words.slice(0, split).join(" ").length - target)) split = i;
  }
  if (text === "OUT OF OFFICE IN ORBIT") split = 3;
  return [words.slice(0, split).join(" "), words.slice(split).join(" ")];
}

/** Coordinates and photo share the same 4:5 viewBox, including in cropped thumbnails. */
export function GarmentPrint({ config, text }: { config: CustomPrint; text: string }) {
  const lines = lettering(text);
  const serif = ["flower", "orbit", "rally"].includes(config.motif);
  return (
    <svg aria-hidden="true" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" className="garment-print">
      <g transform={`translate(${config.x} ${config.y}) scale(${config.width / 125})`} fill={config.ink} color={config.ink}>
        <g transform="translate(0 -20)" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">{motifs[config.motif]}</g>
        {lines.map((line, i) => <text key={i} x="0" y={21 + i * 15} textAnchor="middle" fontFamily={serif ? "Georgia, serif" : "Arial, sans-serif"} fontWeight="bold" fontStyle={config.motif === "rally" ? "italic" : "normal"} fontSize={Math.min(17, 175 / Math.max(line.length, 1))} letterSpacing=".6">{line}</text>)}
      </g>
    </svg>
  );
}
