/**
 * Schematic floor plan from the design (artist's impression).
 * Drawn in a 640×580 box so it scales with its container.
 */
const LABEL = "fill-heading/70 text-[11px] tracking-[0.18em] font-sans";

export function FloorPlan({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 580"
      role="img"
      aria-label="Schematic floor plan with living and dining, kitchen, deck, master bedroom, two bedrooms and bath"
      className={className}
    >
      <g fill="none" stroke="#0e1726">
        {/* Outer walls */}
        <rect x="90" y="80" width="522" height="401" strokeWidth="5" />

        {/* Inner walls */}
        <g strokeWidth="2.5">
          <path d="M291 80V290" />
          <path d="M90 290H230M270 290H291" />
          <path d="M291 311V481" />
          <path d="M291 240H380M440 240H612" />
          <path d="M460 240V481" />
          <path d="M460 371H612" />
        </g>

        {/* Door swings */}
        <g strokeWidth="1.2">
          <path d="M230 290Q250 302 270 290" />
          <path d="M380 240A30 30 0 0 1 440 240" />
        </g>

        {/* Furniture */}
        <g strokeWidth="1">
          <rect x="121" y="130" width="120" height="70" />
          <rect x="331" y="110" width="40" height="100" />
          <rect x="141" y="361" width="90" height="90" />
          <rect x="331" y="371" width="80" height="80" />
          <circle cx="540" cy="426" r="18" />
        </g>
      </g>

      {/* Deck */}
      <rect x="481" y="101" width="110" height="110" fill="#e5dac6" />

      {/* Highlight points */}
      <g fill="#c6a46a">
        <circle cx="181" cy="220" r="13" />
        <circle cx="536" cy="156" r="13" />
        <circle cx="351" cy="271" r="13" />
      </g>

      <g className={LABEL}>
        <text x="121" y="252">LIVING + DINING</text>
        <text x="306" y="232">KITCHEN</text>
        <text x="496" y="192">DECK</text>
        <text x="476" y="282">MASTER</text>
        <text x="121" y="332">BEDROOM 1</text>
        <text x="306" y="344">BEDROOM 2</text>
        <text x="476" y="407">BATH</text>
      </g>
    </svg>
  );
}
