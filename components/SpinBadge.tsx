import { useId } from "react";

/* Slowly rotating circular text with a needle in the middle. */
export function SpinBadge({ text, size = 132, className = "" }: { text: string; size?: number; className?: string }) {
  const id = `spin-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <div className={`spin ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="spin__ring">
        <defs>
          <path id={id} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="289" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 34 192" className="spin__needle">
        <path d="M17 172 L11 64 L11 30 A6 6 0 0 1 23 30 L23 64 Z" fill="currentColor" />
        <ellipse cx="17" cy="33" rx="2.4" ry="8" className="spin__eye" />
      </svg>
    </div>
  );
}
