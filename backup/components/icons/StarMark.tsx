import type { SVGProps } from "react";

/**
 * SKYA brand star: four long points with four small diamond petals.
 * Decorative by default; pass `aria-label` + `role="img"` when it carries meaning.
 */
export function StarMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {/* Long points (N, E, S, W) */}
      <path d="M32 0 36.5 21.5 32 26 27.5 21.5Z" />
      <path d="M64 32 42.5 36.5 38 32 42.5 27.5Z" />
      <path d="M32 64 27.5 42.5 32 38 36.5 42.5Z" />
      <path d="M0 32 21.5 27.5 26 32 21.5 36.5Z" />
      {/* Diagonal petals */}
      <path d="M17 17 27 21.5 29.5 25.5 21.5 25Z" />
      <path d="M47 17 42.5 27 38.5 29.5 39 21.5Z" />
      <path d="M47 47 37 42.5 34.5 38.5 42.5 39Z" />
      <path d="M17 47 21.5 37 25.5 34.5 25 42.5Z" />
    </svg>
  );
}

/** Small four-point sparkle used in eyebrows and the marquee. */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 0 9.3 6.7 16 8 9.3 9.3 8 16 6.7 9.3 0 8 6.7 6.7Z" />
    </svg>
  );
}
