import { Sparkle } from "@/components/icons/StarMark";

/** Points of interest, positioned in percentages of the 680×560 map. */
const PLACES = [
  { label: "[Work hub]", x: 12.5, y: 19.6, labelSide: "right" },
  { label: "[School]", x: 82.4, y: 16.1, labelSide: "right" },
  { label: "[Metro / road]", x: 11.8, y: 85.7, labelSide: "right" },
  { label: "[Hospital]", x: 82.4, y: 83.9, labelSide: "below" },
] as const;

const GRID_X = [70, 160, 250, 340, 430, 520, 610];
const GRID_Y = [70, 160, 250, 340, 430, 520];

/** Illustrative location map. Shown only after the location is approved. */
export function LocationMap() {
  return (
    <div className="relative aspect-[680/560] w-full overflow-hidden rounded-md bg-navy">
      <svg
        aria-hidden="true"
        viewBox="0 0 680 560"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g stroke="#1d2a40" strokeWidth="1">
          {GRID_X.map((x) => (
            <line key={`x${x}`} x1={x} y1="0" x2={x} y2="560" />
          ))}
          {GRID_Y.map((y) => (
            <line key={`y${y}`} x1="0" y1={y} x2="680" y2={y} />
          ))}
        </g>
        <g fill="none" stroke="#2b3d63" strokeLinecap="round">
          <path d="M-10 380C180 330 300 330 420 270S610 150 690 130" strokeWidth="18" />
          <path d="M-10 210C120 214 240 250 330 300S470 340 520 380" strokeWidth="6" />
          <path d="M240 -10C262 120 296 220 330 300S380 470 395 570" strokeWidth="6" />
        </g>
      </svg>

      {/* Project marker */}
      <div className="absolute left-[48.5%] top-[53.6%] -translate-x-1/2 -translate-y-1/2">
        <span className="flex size-[72px] items-center md:size-[140px] justify-center rounded-full bg-white/5">
          <span className="flex size-10 items-center justify-center rounded-full border md:size-20 border-gold/60">
            <span className="size-3 rounded-full bg-gold md:size-6" />
          </span>
        </span>
      </div>

      <p className="absolute left-[50%] top-[67.5%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-cream px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-heading md:text-[12px]">
        <Sparkle className="size-3 text-bronze" />
        SKYA ALTURA · [Approved address]
      </p>

      {PLACES.map((place) => (
        <p
          key={place.label}
          style={{ left: `${place.x}%`, top: `${place.y}%` }}
          className="absolute -translate-y-1/2 text-[10px] uppercase tracking-[0.16em] text-champagne md:text-[12px]"
        >
          <span className="absolute left-0 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-champagne" />
          <span
            className={
              place.labelSide === "below"
                ? "absolute right-1 top-6 whitespace-nowrap"
                : "ml-5 whitespace-nowrap"
            }
          >
            {place.label}
          </span>
        </p>
      ))}
    </div>
  );
}
