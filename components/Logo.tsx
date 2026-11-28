/* Logo 06 · Through-Needle (main wordmark) and Logo 01 · Fused Monogram (icon). */

type WordmarkProps = { size?: number | string; thread?: boolean; animate?: boolean; className?: string };

export function Wordmark({ size = 20, thread = true, animate = false, className = "" }: WordmarkProps) {
  return (
    <span
      className={`wm ${animate ? "wm--animate" : ""} ${className}`}
      style={{ fontSize: size }}
      role="img"
      aria-label="KINZA NOIR"
    >
      <span className="wm__k" aria-hidden="true">K</span>
      <span className="wm__nza" aria-hidden="true">NZA</span>
      <span className="wm__no" aria-hidden="true">NO</span>
      <span className="wm__r" aria-hidden="true">R</span>
      <svg className="wm__needle" viewBox="0 0 34 192" aria-hidden="true">
        {thread && (
          <path
            className="wm__thread"
            d="M17 30 C 40 -26, 150 -40, 236 0"
            pathLength={1}
          />
        )}
        <g className="wm__needle-body">
          <path d="M17 172 L11 64 L11 30 A6 6 0 0 1 23 30 L23 64 Z" fill="currentColor" />
          <ellipse cx="17" cy="33" rx="2.4" ry="8" className="wm__eye" />
        </g>
      </svg>
    </span>
  );
}

/** Bold version of the fused KN monogram: holds up at small sizes. */
export function Monogram({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={9}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role="img"
      aria-label="KINZA NOIR monogram"
    >
      <path d="M14 12 V108 M86 12 V108 M19 60 L54 16 M19 64 L82 104" />
    </svg>
  );
}
