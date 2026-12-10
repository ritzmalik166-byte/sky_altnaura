"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/cn";

/*
 * Placeholder floor plan from the design, redrawn as one inline SVG on the
 * 540 x 420 artboard so every line can be drafted stroke by stroke.
 * Geometry is the Figma vectors, offset to their artboard positions.
 */

const INK = "#141B26";
const FIXTURE = "#5B6270";
const GOLD = "#C6A46A";
const EASE = [0.65, 0, 0.35, 1] as const;

type Stroke = { d: string; x: number; y: number; width: number; color: string; at: number; duration: number };

/** Drafting order: shell, partitions, door swings, built-ins. `at` is the start time in seconds. */
const STROKES: Stroke[] = [
  { d: "M2.5 2.5H522.5V402.5H2.5V2.5Z", x: 7.5, y: 7.5, width: 5, color: INK, at: 0.45, duration: 1.6 },
  {
    d: "M200 0V170M200 230V400M0 210H140M180 210H200M200 160H290M350 160H520M370 160V400M370 290H520",
    x: 10,
    y: 10,
    width: 2.2,
    color: INK,
    at: 1.35,
    duration: 1.5,
  },
  {
    d: "M150.275 30.55C150.275 22.5935 153.436 14.9629 159.062 9.33679C164.688 3.7107 172.319 0.55 180.275 0.55C188.231 0.55 195.862 3.7107 201.488 9.33679C207.114 14.9629 210.275 22.5935 210.275 30.55M0.275 80.55C6.35577 84.0607 13.2535 85.909 20.275 85.909C27.2965 85.909 34.1942 84.0607 40.275 80.55",
    x: 149.725,
    y: 139.45,
    width: 1.1,
    color: INK,
    at: 2.4,
    duration: 0.9,
  },
  { d: "M0.5 0.5H120.5V70.5H0.5V0.5Z", x: 39.5, y: 59.5, width: 1, color: FIXTURE, at: 2.55, duration: 0.8 },
  { d: "M0.5 0.5H40.5V100.5H0.5V0.5Z", x: 249.5, y: 39.5, width: 1, color: FIXTURE, at: 2.65, duration: 0.8 },
  { d: "M0.5 0.5H90.5V90.5H0.5V0.5Z", x: 59.5, y: 289.5, width: 1, color: FIXTURE, at: 2.75, duration: 0.8 },
  { d: "M0.5 0.5H80.5V80.5H0.5V0.5Z", x: 249.5, y: 299.5, width: 1, color: FIXTURE, at: 2.85, duration: 0.8 },
  {
    d: "M36.5 18.5C36.5 28.4411 28.4411 36.5 18.5 36.5C8.55887 36.5 0.5 28.4411 0.5 18.5C0.5 8.55887 8.55887 0.5 18.5 0.5C28.4411 0.5 36.5 8.55887 36.5 18.5Z",
    x: 441.5,
    y: 336.5,
    width: 1,
    color: FIXTURE,
    at: 2.95,
    duration: 0.7,
  },
];

/** Gold hotspots (centres on the artboard). */
const DOTS = [
  { cx: 100, cy: 150 },
  { cx: 270, cy: 200 },
  { cx: 455, cy: 85 },
];

/** Dimension lines along the top and left edges, with end ticks. */
const DIMENSIONS = ["M10 -6H530M10 -11V-1M530 -11V-1M210 -9V-3M380 -9V-3", "M-6 10V410M-11 10H-1M-11 410H-1M-9 220H-3"];

/** Room labels, as percent of the drawing. */
const ROOMS = [
  { name: "LIVING + DINING", x: 7.407, y: 40.476 },
  { name: "BEDROOM 1", x: 7.407, y: 59.524 },
  { name: "KITCHEN", x: 41.667, y: 35.714 },
  { name: "BEDROOM 2", x: 41.667, y: 62.381 },
  { name: "BATH", x: 73.148, y: 77.381 },
  { name: "DECK", x: 76.852, y: 26.19 },
  { name: "MASTER", x: 73.148, y: 47.619 },
];

/** Blueprint grid every 45 units. */
const GRID_X = Array.from({ length: 13 }, (_, i) => i * 45);
const GRID_Y = Array.from({ length: 10 }, (_, i) => i * 45 + 7.5);

/**
 * The drawing is drafted like an architect's sheet: a faint blueprint grid and
 * dimension lines appear, a gold pen traces each wall and the ink follows it,
 * door swings and built-ins are sketched in, the deck is washed in gold, the
 * hotspots drop in with a ripple, and finally the rooms are lettered.
 * Replays from the start whenever it is remounted (new configuration).
 */
export function FloorPlan({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const at = (delay: number, duration: number): Transition => ({ delay, duration, ease: EASE });

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      role="img"
      aria-label="Placeholder floor plan: living and dining, kitchen, deck, master bedroom, two bedrooms and bath"
      className={cn("relative", className)}
    >
      <svg viewBox="0 0 540 420" preserveAspectRatio="none" overflow="visible" className="absolute inset-0 size-full">
        {/* Blueprint grid: fades in, then recedes behind the ink */}
        <motion.g
          stroke={GOLD}
          strokeWidth={0.5}
          variants={{
            hidden: { opacity: 0 },
            shown: { opacity: [0, 0.55, 0.16], transition: { duration: 3.2, times: [0, 0.3, 1] } },
          }}
        >
          {GRID_X.map((x) => (
            <motion.line
              key={`v${x}`}
              x1={x}
              x2={x}
              y1={0}
              y2={420}
              variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1, transition: at(x / 1800, 0.9) } }}
            />
          ))}
          {GRID_Y.map((y) => (
            <motion.line
              key={`h${y}`}
              x1={0}
              x2={540}
              y1={y}
              y2={y}
              variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1, transition: at(y / 1800, 0.9) } }}
            />
          ))}
        </motion.g>

        {/* Dimension lines */}
        {DIMENSIONS.map((d) => (
          <motion.path
            key={d}
            d={d}
            stroke={GOLD}
            strokeWidth={0.8}
            fill="none"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              shown: { pathLength: 1, opacity: 0.8, transition: at(0.2, 1.4) },
            }}
          />
        ))}

        {/* Deck wash, poured in from its corner */}
        <motion.rect
          x={400}
          y={30}
          width={110}
          height={110}
          fill={GOLD}
          fillOpacity={0.28}
          style={{ transformBox: "fill-box", transformOrigin: "100% 0%" }}
          variants={{ hidden: { scale: 0, opacity: 0 }, shown: { scale: 1, opacity: 1, transition: at(3.05, 1) } }}
        />

        {/* Walls and fittings: gold pen first, ink right behind it */}
        {STROKES.map((stroke) => (
          <g key={stroke.d} transform={`translate(${stroke.x} ${stroke.y})`} fill="none" strokeLinecap="square">
            <motion.path
              d={stroke.d}
              stroke={GOLD}
              strokeWidth={stroke.width + 1.2}
              variants={{
                hidden: { pathLength: 0, opacity: 1 },
                shown: {
                  pathLength: 1,
                  opacity: 0,
                  transition: {
                    pathLength: at(stroke.at, stroke.duration),
                    opacity: { delay: stroke.at + stroke.duration, duration: 0.8 },
                  },
                },
              }}
            />
            <motion.path
              d={stroke.d}
              stroke={stroke.color}
              strokeWidth={stroke.width}
              variants={{
                hidden: { pathLength: 0 },
                shown: { pathLength: 1, transition: at(stroke.at + 0.22, stroke.duration) },
              }}
            />
          </g>
        ))}

        {/* Hotspots drop in with a ripple */}
        {DOTS.map((dot, index) => (
          <g key={dot.cx}>
            <motion.circle
              cx={dot.cx}
              cy={dot.cy}
              r={13}
              fill="none"
              stroke={GOLD}
              strokeWidth={1}
              style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
              variants={{
                hidden: { scale: 0.6, opacity: 0 },
                shown: {
                  scale: [0.6, 2.4],
                  opacity: [0, 0.9, 0],
                  transition: { delay: 3.35 + index * 0.14, duration: 1.4 },
                },
              }}
            />
            <motion.circle
              cx={dot.cx}
              cy={dot.cy}
              r={13}
              fill={GOLD}
              style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
              variants={{
                hidden: { scale: 0 },
                shown: {
                  scale: 1,
                  transition: { delay: 3.3 + index * 0.14, type: "spring", stiffness: 260, damping: 14 },
                },
              }}
            />
          </g>
        ))}
      </svg>

      {/* Room lettering, written in letter by letter */}
      {ROOMS.map((label, index) => (
        <motion.span
          key={label.name}
          aria-hidden
          variants={{
            hidden: {},
            shown: { transition: { delayChildren: 3.5 + index * 0.09, staggerChildren: 0.025 } },
          }}
          style={{ left: `${label.x}%`, top: `${label.y}%` }}
          className="absolute text-[7px] leading-[1.4] font-medium tracking-[0.16em] whitespace-nowrap text-body sm:text-[9px] lg:text-[10px]"
        >
          {label.name.split("").map((char, i) => (
            <motion.span
              key={i}
              className="inline-block whitespace-pre"
              variants={{
                hidden: { opacity: 0, y: "0.6em" },
                shown: { opacity: 1, y: 0, transition: { duration: 0.35 } },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.div>
  );
}
