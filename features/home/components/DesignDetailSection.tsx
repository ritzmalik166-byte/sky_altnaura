"use client";

import { type MotionValue, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DESIGN_THINKING } from "../data/home-content";

/**
 * Desktop positions inside the 1280 × 720 "Loupe layout" frame, as percentages.
 * `ring` is how far the loupe artwork (with its baked-in gold ring) bleeds past the circle.
 */
const DESKTOP_POSITIONS = [
  { loupe: "lg:top-[3.472%]", text: "lg:top-[7.361%]", ring: "-inset-[1.67%]", trim: "circle(48.3%)", anchorY: 115 },
  { loupe: "lg:top-[37.5%]", text: "lg:top-[38.958%]", ring: "-inset-[0.56%]", trim: "circle(49.4%)", anchorY: 360 },
  { loupe: "lg:top-[71.528%]", text: "lg:top-[72.986%]", ring: "-inset-[0.56%]", trim: "circle(49.4%)", anchorY: 605 },
];

/** Leader-line geometry on the 1280 x 720 layout: photo frame size and the loupes' left edge. */
const FRAME = { width: 700, height: 720 };
const LOUPE_EDGE_X = 775;
/** Gap left round the number marker so the line meets its edge, not its centre. */
const MARKER_GAP = 22;

/** How far the photo magnifies when a loupe is hovered. */
const ZOOM = 2.3;
/** How much of the way the hotspot travels toward the centre of the frame while zoomed. */
const CENTRING = 0.55;
/** Pointer movement inside a loupe pans the zoom by up to ± this many % of the photo. */
const PAN = 7;

/** Soft, overshoot-free glide for the zoom and pan. */
const SPRING = { stiffness: 42, damping: 19, mass: 1.1 };
/** Moving from one detail to another, the lens eases back to this zoom mid-way, then settles in. */
const TRAVEL_ZOOM = 1.55;
const TRAVEL_MS = 420;

/** Share of the pinned scroll that shows the full photo before detail 01 activates. */
const LEAD_IN = 0.16;

/**
 * 04 Design thinking · detail loupes.
 * Scroll: on desktop the layout stays stuck in view; the full photo shows first, then each
 * further stretch of scrolling activates detail 01, 02 and 03 and the photo zooms
 * into it. On smaller screens the photo sticks to the top while the loupes scroll
 * past, and the loupe crossing the middle of the screen is the active one.
 * Manual: hovering (or tapping / focusing) a loupe takes over and glides the photo
 * into that detail with spring physics; moving the pointer inside it pans the view.
 */
export function DesignDetailSection() {
  const { details } = DESIGN_THINKING;
  const [scrollStep, setScrollStep] = useState<number | null>(null);
  const [manual, setManual] = useState<number | null>(null);
  const active = manual ?? scrollStep;
  const layoutRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Target hotspot (in % of the photo) and zoom level, all eased with springs.
  const focusX = useMotionValue(50);
  const focusY = useMotionValue(50);
  const zoomTarget = useMotionValue(1);
  const x = useSpring(focusX, SPRING);
  const y = useSpring(focusY, SPRING);
  const scale = useSpring(zoomTarget, SPRING);

  /** Translate that brings the focus point part of the way to the centre, clamped so the photo always covers. */
  const shift = (point: number, s: number) => {
    const fromCentre = point - 50;
    const limit = ((s - 1) / 2) * 100;
    return Math.max(-limit, Math.min(limit, fromCentre * (1 - CENTRING - s)));
  };
  const translateX = useTransform(() => `${shift(x.get(), scale.get())}%`);
  const translateY = useTransform(() => `${shift(y.get(), scale.get())}%`);
  const counterScale = useTransform(scale, (s) => 1 / s);

  // Glide to whichever detail is active (scroll-driven or manual), or back out to the full photo.
  // Going detail -> detail, the lens first eases back a little so the move reads as one
  // smooth camera travel rather than a whip-pan across a magnified photo.
  const previousActive = useRef<number | null>(null);
  useEffect(() => {
    const from = previousActive.current;
    previousActive.current = active;
    if (active === null) {
      zoomTarget.set(1);
      focusX.set(50);
      focusY.set(50);
      return;
    }
    const { hotspot } = details[active];
    focusX.set(hotspot.x);
    focusY.set(hotspot.y);
    if (from === null || from === active) {
      zoomTarget.set(ZOOM);
      return;
    }
    zoomTarget.set(TRAVEL_ZOOM);
    const timer = window.setTimeout(() => zoomTarget.set(ZOOM), TRAVEL_MS);
    return () => window.clearTimeout(timer);
  }, [active, details, focusX, focusY, zoomTarget]);

  // Scroll-driven steps.
  useEffect(() => {
    const layout = layoutRef.current;
    if (!layout) return;
    let current: number | null = null;
    const update = (step: number | null) => {
      if (step === current) return;
      current = step;
      setScrollStep(step);
      setManual(null); // scrolling to a new step takes over from a tapped loupe
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      // The layout is CSS-sticky inside a tall track; this only measures how far through it the reader is.
      const stuckAt = () => parseFloat(getComputedStyle(layout).top) || 0;
      ScrollTrigger.create({
        trigger: layout.parentElement ?? layout,
        start: () => `top ${stuckAt()}px`,
        end: () => `bottom ${stuckAt() + layout.offsetHeight}px`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          update(
            progress < LEAD_IN
              ? null
              : Math.min(details.length - 1, Math.floor((progress - LEAD_IN) / ((1 - LEAD_IN) / details.length))),
          );
        },
        onLeaveBack: () => update(null),
      });
    });
    mm.add("(max-width: 1023px)", () => {
      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          end: "bottom 62%",
          onEnter: () => update(index),
          onEnterBack: () => update(index),
          onLeaveBack: () => index === 0 && update(null),
        });
      });
    });
    return () => mm.revert();
  }, [details.length]);

  const focus = (index: number) => setManual(index);
  const release = () => setManual(null);

  /** Real-time pan: the pointer's position inside the loupe nudges the focus point. */
  const pan = (index: number, event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - rect.left) / rect.width - 0.5;
    const dy = (event.clientY - rect.top) / rect.height - 0.5;
    const { hotspot } = details[index];
    focusX.set(hotspot.x + dx * PAN * 2);
    focusY.set(hotspot.y + dy * PAN * 2);
  };

  return (
    <section id="design-thinking" className="bg-navy py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-12 lg:gap-[72px]">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <SectionLabel tone="dark">{DESIGN_THINKING.label}</SectionLabel>
            <DisplayHeading
              lead={DESIGN_THINKING.lead}
              accent={DESIGN_THINKING.accent}
              tone="dark"
              className="max-w-[680px] text-h68 leading-[1.04] tracking-[-0.005em]"
            />
          </div>
          <p
            data-anim="lines"
            className="max-w-[400px] text-base leading-[1.65] text-cream/75 sm:text-[17px] lg:w-[31.25%] lg:shrink-0"
          >
            {DESIGN_THINKING.intro}
          </p>
        </div>

        {/* Loupe layout: photo + leader lines + loupes */}
        {/*
          Scroll track (desktop): as tall as the layout plus the stepped scroll, so the
          layout stays stuck, centred in the viewport, while details 01-03 play.
        */}
        <div className="lg:h-[calc(min(720px,56.25vw-90px)+240svh)]">
          <div
            ref={layoutRef}
            className="relative lg:sticky lg:top-[max(88px,calc(50svh-min(360px,28.125vw-45px)))] lg:aspect-[1280/720]"
          >
            <div
              data-anim="doors"
              className="relative z-10 aspect-[700/720] w-full overflow-hidden max-lg:sticky max-lg:top-[84px] max-lg:mx-auto max-lg:w-[min(100%,calc(52svh*0.9722))] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[54.6875%]"
            >
              {/* Zoom layer: photo and hotspots magnify together */}
              <motion.div
                style={{ x: translateX, y: translateY, scale }}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={DESIGN_THINKING.image.src}
                  alt={DESIGN_THINKING.image.alt}
                  title={DESIGN_THINKING.image.title}
                  fill
                  sizes="(min-width: 1440px) 1400px, (min-width: 1024px) 100vw, 200vw"
                  className="object-cover"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  {details.map((detail, index) => (
                    <motion.span
                      key={detail.number}
                      style={{ left: `${detail.hotspot.x}%`, top: `${detail.hotspot.y}%`, scale: counterScale }}
                      className={cn(
                        "absolute flex size-8 items-center justify-center rounded-full bg-gold text-sm leading-none font-medium text-navy transition-[opacity,box-shadow] duration-500 sm:size-9",
                        active === null || active === index ? "opacity-100" : "opacity-0",
                        active === index
                          ? "shadow-[0_0_0_10px_rgba(199,163,107,0.35),0_0_0_22px_rgba(199,163,107,0.15)]"
                          : "animate-hotspot shadow-[0_0_0_8px_rgba(199,163,107,0.45)]",
                      )}
                    >
                      {index + 1}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Vignette that gathers focus while zoomed */}
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,23,38,0)_45%,rgba(14,23,38,0.55)_100%)] transition-opacity duration-700",
                  active === null ? "opacity-0" : "opacity-100",
                )}
              />
              <ImageTag className="absolute top-5 left-5">Conceptual</ImageTag>
            </div>

            {/*
              Leader lines (desktop): each runs from a number marker on the photo to its
              loupe, and follows the marker live as the photo zooms and pans. While a
              detail is active only its line shows (solid gold); lines whose marker
              leaves the frame fade out.
            */}
            <div
              aria-hidden
              data-anim="wipe"
              data-duration="2"
              data-delay="0.6"
              className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
            >
              <svg viewBox="0 0 1280 720" preserveAspectRatio="none" className="size-full overflow-visible">
                {details.map((detail, index) => (
                  <LeaderLine
                    key={detail.number}
                    hotspot={detail.hotspot}
                    anchorY={DESKTOP_POSITIONS[index].anchorY}
                    x={x}
                    y={y}
                    scale={scale}
                    shift={shift}
                    state={active === null ? "idle" : active === index ? "active" : "hidden"}
                  />
                ))}
              </svg>
            </div>

            {/* Loupes + captions */}
            <ol className="mt-12 flex flex-col gap-10 lg:mt-0 lg:contents">
              {details.map((detail, index) => {
                const position = DESKTOP_POSITIONS[index];
                const isActive = active === index;
                return (
                  <li
                    key={detail.number}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    className="flex items-center gap-6 sm:gap-8 lg:contents"
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Look closer at detail ${detail.number}: ${detail.question}`}
                      onPointerEnter={(event) => event.pointerType === "mouse" && focus(index)}
                      onPointerMove={(event) => pan(index, event)}
                      onPointerLeave={(event) => event.pointerType === "mouse" && release()}
                      onClick={() => (isActive ? release() : focus(index))}
                      onFocus={(event) => event.currentTarget.matches(":focus-visible") && focus(index)}
                      onBlur={(event) => event.currentTarget.matches(":focus-visible") && release()}
                      data-anim="iris"
                      data-delay={0.25 + index * 0.18}
                      className={cn(
                        "relative aspect-square w-28 shrink-0 cursor-zoom-in rounded-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-36 lg:absolute lg:left-[60.547%] lg:w-[14.0625%]",
                        isActive && "scale-[1.06]",
                        position.loupe,
                      )}
                    >
                      {/* Active ring: a gold border is drawn round the loupe, like the first one's */}
                      {/* Resting ring: the same thin gold line on every loupe */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 z-10 rounded-full border border-gold/55"
                      />
                      <svg
                        aria-hidden
                        viewBox="0 0 100 100"
                        className="pointer-events-none absolute inset-0 z-10 size-full -rotate-90 overflow-visible"
                      >
                        <motion.circle
                          cx={50}
                          cy={50}
                          r={50}
                          fill="none"
                          stroke="#C6A46A"
                          strokeWidth={3}
                          vectorEffect="non-scaling-stroke"
                          initial={false}
                          animate={isActive ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                          transition={{
                            pathLength: { duration: 1.1, ease: [0.65, 0, 0.35, 1] },
                            opacity: { duration: isActive ? 0.2 : 0.6 },
                          }}
                        />
                      </svg>
                      <motion.span
                        aria-hidden
                        initial={false}
                        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute -inset-[11%] rounded-full border border-gold/30"
                      />
                      <span className={cn("absolute block", position.ring)} style={{ clipPath: position.trim }}>
                        <Image
                          src={detail.loupe}
                          alt={detail.loupeAlt}
                          fill
                          sizes="(min-width: 1024px) 14vw, 144px"
                          className="object-contain"
                        />
                      </span>
                    </button>

                    <div
                      className={cn(
                        "flex flex-col items-start gap-2.5 transition-opacity duration-700 ease-out lg:absolute lg:left-[76.953%] lg:w-[25.781%]",
                        active !== null && !isActive && "opacity-45",
                        position.text,
                      )}
                    >
                      <p className="font-serif text-[22px] leading-none font-medium text-gold italic">
                        {detail.number}
                      </p>
                      <h3
                        data-anim="lines"
                        className={cn(
                          "font-serif text-[clamp(24px,2.2222vw,32px)] leading-[1.1] font-medium",
                          index === 0 || isActive ? "text-cream" : "text-cream/85",
                        )}
                      >
                        {detail.question}
                      </h3>
                      <dl className="flex flex-col gap-1 text-[13px] leading-[1.35] text-cream/70 sm:text-sm">
                        <div className="flex gap-2">
                          <dt>Decision</dt>
                          <dd>{detail.decision}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt>Benefit</dt>
                          <dd>{detail.benefit}</dd>
                        </div>
                      </dl>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

type Shift = (point: number, scale: number) => number;

/** One leader line, recomputed every frame from the zoom springs. */
function LeaderLine({
  hotspot,
  anchorY,
  x,
  y,
  scale,
  shift,
  state,
}: {
  hotspot: { x: number; y: number };
  anchorY: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  shift: Shift;
  state: "idle" | "active" | "hidden";
}) {
  // Where the marker sits on the layout right now: scaled about the frame centre, then shifted.
  const markerX = useTransform(() => {
    const s = scale.get();
    const w = FRAME.width;
    return w / 2 + ((hotspot.x / 100) * w - w / 2) * s + (shift(x.get(), s) / 100) * w;
  });
  const markerY = useTransform(() => {
    const s = scale.get();
    const h = FRAME.height;
    return h / 2 + ((hotspot.y / 100) * h - h / 2) * s + (shift(y.get(), s) / 100) * h;
  });
  // Start at the marker's edge, on the way to the loupe.
  const startX = useTransform(() => {
    const dx = LOUPE_EDGE_X - markerX.get();
    const dy = anchorY - markerY.get();
    return markerX.get() + (dx / Math.hypot(dx, dy)) * MARKER_GAP;
  });
  const startY = useTransform(() => {
    const dx = LOUPE_EDGE_X - markerX.get();
    const dy = anchorY - markerY.get();
    return markerY.get() + (dy / Math.hypot(dx, dy)) * MARKER_GAP;
  });
  // Fade out when the marker is outside the photo frame.
  const inFrame = useTransform(() => {
    const mx = markerX.get();
    const my = markerY.get();
    const edge = Math.min(mx, FRAME.width - mx, my, FRAME.height - my);
    return Math.max(0, Math.min(1, edge / 30));
  });

  return (
    <motion.g animate={{ opacity: state === "hidden" ? 0 : 1 }} transition={{ duration: 0.5 }}>
      <motion.g style={{ opacity: inFrame }}>
        <motion.line
          x1={startX}
          y1={startY}
          x2={LOUPE_EDGE_X}
          y2={anchorY}
          stroke="#C6A46A"
          vectorEffect="non-scaling-stroke"
          animate={{
            strokeWidth: state === "active" ? 1.4 : 1,
            strokeOpacity: state === "active" ? 1 : 0.75,
          }}
          transition={{ duration: 0.6 }}
          strokeDasharray={state === "active" ? "none" : "4 4"}
        />
        <motion.circle
          cx={LOUPE_EDGE_X}
          cy={anchorY}
          r={3}
          fill="#C6A46A"
          animate={{ opacity: state === "active" ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
      </motion.g>
    </motion.g>
  );
}
