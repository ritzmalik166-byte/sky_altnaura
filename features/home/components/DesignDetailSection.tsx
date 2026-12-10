"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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
  { loupe: "lg:top-[3.472%]", text: "lg:top-[7.361%]", ring: "-inset-[1.67%]" },
  { loupe: "lg:top-[37.5%]", text: "lg:top-[38.958%]", ring: "-inset-[0.56%]" },
  { loupe: "lg:top-[71.528%]", text: "lg:top-[72.986%]", ring: "-inset-[0.56%]" },
];

/** How far the photo magnifies when a loupe is hovered. */
const ZOOM = 2.3;
/** How much of the way the hotspot travels toward the centre of the frame while zoomed. */
const CENTRING = 0.55;
/** Pointer movement inside a loupe pans the zoom by up to ± this many % of the photo. */
const PAN = 7;

const SPRING = { stiffness: 70, damping: 18, mass: 0.9 };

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
  useEffect(() => {
    if (active === null) {
      zoomTarget.set(1);
      focusX.set(50);
      focusY.set(50);
      return;
    }
    const { hotspot } = details[active];
    focusX.set(hotspot.x);
    focusY.set(hotspot.y);
    zoomTarget.set(ZOOM);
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

            {/* Dashed leader lines from each hotspot to its loupe (desktop only); step aside while zoomed */}
            <div
              aria-hidden
              data-anim="wipe"
              data-duration="2"
              data-delay="0.6"
              className={cn(
                "pointer-events-none absolute inset-0 hidden transition-opacity duration-500 lg:block",
                active === null ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src="/images/home/icons/detail-leader-lines.svg"
                alt=""
                width={1280}
                height={720}
                className="size-full"
              />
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
                        "relative aspect-square w-28 shrink-0 cursor-zoom-in rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-36 lg:absolute lg:left-[60.547%] lg:w-[14.0625%]",
                        isActive && "scale-[1.06]",
                        position.loupe,
                      )}
                    >
                      <span className={cn("absolute block", position.ring)}>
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
                        "flex flex-col items-start gap-2.5 transition-opacity duration-500 lg:absolute lg:left-[76.953%] lg:w-[25.781%]",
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
