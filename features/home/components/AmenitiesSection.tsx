"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { AMENITIES } from "../data/home-content";

const EASE = [0.77, 0, 0.175, 1] as const;
const DURATION = 1.15;

type Photo = { src: string; alt: string };

/**
 * A fixed frame whose photo changes with a parallax wipe: the new photo is revealed
 * by a moving edge while the picture inside it drifts the opposite way; the old one
 * sinks back and dims underneath. `direction` is +1 moving down the list (the wipe
 * rises from below) and -1 moving up (it falls from above). Every photo stays
 * mounted, so nothing loads mid-transition and the frame is never empty.
 */
function WipeFrame({
  photos,
  current,
  previous,
  direction,
  delay = 0,
  title,
  sizes,
}: {
  photos: readonly Photo[];
  current: number;
  previous: number;
  direction: 1 | -1;
  delay?: number;
  title?: string;
  sizes: string;
}) {
  const hidden = direction === 1 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
  const transition = { duration: DURATION, ease: EASE, delay };

  return (
    <>
      {photos.map((photo, index) => {
        const state = index === current ? "in" : index === previous ? "out" : "idle";
        // The first render shows the current photo straight away.
        const entering = state === "in" && previous >= 0;
        return (
          <motion.div
            key={photo.src}
            initial={false}
            animate={
              state === "in"
                ? {
                    clipPath: entering ? [hidden, "inset(0% 0% 0% 0%)"] : "inset(0% 0% 0% 0%)",
                    zIndex: 2,
                  }
                : state === "out"
                  ? { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }
                  : { clipPath: hidden, zIndex: 0 }
            }
            transition={{
              ...transition,
              zIndex: { duration: 0 },
              ...(state === "idle" ? { duration: 0 } : {}),
            }}
            aria-hidden={state !== "in"}
            className="absolute inset-0 overflow-hidden"
          >
            {/* Oversized so the parallax drift never exposes an edge */}
            <motion.div
              initial={false}
              animate={
                state === "in"
                  ? {
                      y: entering ? [`${12 * direction}%`, "0%"] : "0%",
                      scale: entering ? [1.12, 1] : 1,
                      filter: "brightness(1)",
                    }
                  : state === "out"
                    ? {
                        y: `${-9 * direction}%`,
                        scale: 1.04,
                        filter: "brightness(0.55)",
                      }
                    : { y: "0%", scale: 1, filter: "brightness(1)" }
              }
              transition={state === "idle" ? { duration: 0 } : transition}
              className="absolute inset-x-0 -inset-y-[18%] will-change-transform"
            >
              <Image
                src={photo.src}
                alt={state === "in" ? photo.alt : ""}
                title={state === "in" ? title : undefined}
                fill
                sizes={sizes}
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        );
      })}
    </>
  );
}

/**
 * Close-up "details" shown in the small circle, one per amenity in turn: the spa
 * artwork, then tight crops of the amenity photos.
 */
const DETAILS = [
  { src: AMENITIES.detailImage.src, alt: AMENITIES.detailImage.alt, crop: "object-center", zoom: 1 },
  { src: "/images/home/amenity-pool.jpg", alt: "Close-up of the pool and its lit tiles", crop: "object-[30%_75%]", zoom: 1.9 },
  { src: "/images/home/amenity-gym.jpg", alt: "Close-up of the fitness studio equipment", crop: "object-[55%_65%]", zoom: 2.1 },
];

/**
 * The detail circle. On each change the new close-up opens as an iris from the
 * centre while it turns and settles; the old one dims and turns away underneath.
 * All details stay mounted, so the circle is never blank.
 */
function DetailCircle({ current, previous }: { current: number; previous: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-full bg-navy ring-[3px] ring-navy">
      {DETAILS.map((detail, index) => {
        const state = index === current ? "in" : index === previous ? "out" : "idle";
        const entering = state === "in" && previous >= 0 && previous !== current;
        return (
          <motion.div
            key={detail.src}
            initial={false}
            animate={
              state === "in"
                ? {
                    clipPath: entering ? ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)"] : "circle(75% at 50% 50%)",
                    rotate: entering ? [-35, 0] : 0,
                    filter: "brightness(1)",
                    zIndex: 2,
                  }
                : state === "out"
                  ? { clipPath: "circle(75% at 50% 50%)", rotate: 25, filter: "brightness(0.4)", zIndex: 1 }
                  : { clipPath: "circle(0% at 50% 50%)", rotate: 0, filter: "brightness(1)", zIndex: 0 }
            }
            transition={
              state === "idle"
                ? { duration: 0 }
                : { duration: 1.1, ease: [0.76, 0, 0.24, 1], zIndex: { duration: 0 } }
            }
            aria-hidden={state !== "in"}
            className="absolute inset-0"
          >
            <motion.div
              initial={false}
              animate={{ scale: state === "in" ? detail.zoom : detail.zoom * 1.15 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={detail.src}
                alt={state === "in" ? detail.alt : ""}
                fill
                sizes="(min-width: 1024px) 320px, 50vw"
                className={`object-cover ${detail.crop}`}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * 07 Amenities · index with layered preview.
 * Hovering (or tapping) a name makes it active and swaps the preview.
 * Below lg (tablets and phones) it is a plain grid of cards: photo + name.
 * Preview positions are percentages of the Figma 580 × 640 frame.
 */
export function AmenitiesSection() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const { items, images } = AMENITIES;

  const [direction, setDirection] = useState<1 | -1>(1);

  const select = (index: number) => {
    if (index === active) return;
    setDirection(index > active ? 1 : -1);
    setPrevious(active);
    setActive(index);
  };
  const count = images.length;
  const front = (index: number) => (index < 0 ? -1 : index % count);
  const back = (index: number) => (index < 0 ? -1 : (index + 1) % count);
  const current = items[active];
  return (
    <section id="amenities" className="bg-navy py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-12 lg:gap-[72px]">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <SectionLabel tone="dark">{AMENITIES.label}</SectionLabel>
            <DisplayHeading
              lead={AMENITIES.lead}
              accent={AMENITIES.accent}
              tone="dark"
              className="max-w-[700px] text-h68 leading-[1.04] tracking-[-0.005em]"
            />
          </div>
          <Button href="/#amenities" variant="outline-gold" arrow className="self-start lg:self-auto">
            View all amenities
          </Button>
        </div>

        {/* Tablet / mobile: simple cards, photo + name */}
        <ul data-anim="blinds" className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 lg:hidden">
          {items.map((item) => (
            <li key={item.number} data-anim-item className="flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-midnight">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  title={item.name}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="flex items-baseline gap-3 font-serif text-[24px] leading-[1.15] font-medium text-cream sm:text-[26px]">
                <span className="text-lg text-gold italic [font-variant-numeric:lining-nums]">{item.number}</span>
                {item.name}
              </h3>
            </li>
          ))}
        </ul>

        {/* Desktop: amenity index + layered preview */}
        <div className="hidden lg:flex lg:flex-row lg:items-center lg:gap-20">
          {/* Amenity index */}
          <ul data-anim="louvres" className="flex flex-col border-t border-cream/14 lg:flex-1">
            {items.map((item, index) => {
              const isActive = index === active;
              return (
                <li key={item.number} data-anim-item className="border-b border-cream/14">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(index)}
                    onMouseEnter={() => select(index)}
                    onFocus={() => select(index)}
                    className="flex w-full items-center gap-4 py-[26px] text-left sm:gap-6"
                  >
                    <span
                      className={cn(
                        "font-serif text-[22px] leading-[1.2] font-medium italic transition-colors duration-300",
                        isActive ? "text-gold" : "text-gold/60",
                      )}
                    >
                      {item.number}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span
                        className={cn(
                          "font-serif text-[clamp(28px,3.0556vw,44px)] leading-[1.1] font-medium transition-colors duration-300",
                          isActive ? "text-champagne" : "text-cream/55",
                        )}
                      >
                        {item.name}
                      </span>
                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500",
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-1 text-[15px] leading-[1.35] text-cream/70">{item.use}</span>
                        </span>
                      </span>
                    </span>
                    <span
                      className={cn(
                        "hidden text-[11px] leading-none font-medium tracking-[0.2em] uppercase transition-colors duration-300 sm:block lg:hidden xl:block",
                        isActive ? "text-cream/80" : "text-cream/45",
                      )}
                    >
                      {item.moment}
                    </span>
                    {isActive && (
                      <span className="flex size-11 shrink-0 animate-fade-in items-center justify-center rounded-full bg-gold">
                        <ArrowIcon tone="navy" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Layered preview */}
          <div className="relative order-first aspect-[580/640] w-full lg:order-none lg:w-[45.3125%] lg:shrink-0">
            {/* Back frame (fixed) */}
            <div
              data-anim="blind depth"
              data-from="top"
              data-speed="-14"
              className="absolute top-0 left-[41.379%] h-[68.75%] w-[58.621%] overflow-hidden rounded-[2px] bg-midnight opacity-55"
            >
              <WipeFrame
                photos={images}
                current={back(active)}
                previous={back(previous) === back(active) ? -1 : back(previous)}
                direction={direction}
                delay={0.1}
                sizes="(min-width: 1440px) 340px, (min-width: 1024px) 27vw, 59vw"
              />
            </div>

            <div
              aria-hidden
              data-anim="frame"
              data-delay="0.5"
              className="absolute top-[15%] left-[4.138%] h-[81.25%] w-[72.414%] border border-gold/60"
            />

            {/* Front frame (fixed) */}
            <div
              data-anim="blind"
              data-from="left"
              data-delay="0.2"
              className="absolute top-[18.75%] left-0 h-[81.25%] w-[72.414%] overflow-hidden rounded-[2px] bg-midnight"
            >
              <WipeFrame
                photos={images}
                current={front(active)}
                previous={front(previous) === front(active) ? -1 : front(previous)}
                direction={direction}
                title={current.name}
                sizes="(min-width: 1440px) 420px, (min-width: 1024px) 33vw, 73vw"
              />
              <ImageTag className="absolute top-5 left-5 z-[4]">Conceptual</ImageTag>
            </div>

            <div
              data-anim="iris depth"
              data-speed="24"
              data-delay="0.7"
              className="absolute top-[51.5625%] left-[70.69%] aspect-square w-[25.862%]"
            >
              <DetailCircle current={active % DETAILS.length} previous={previous < 0 ? -1 : previous % DETAILS.length} />
            </div>

            <div
              aria-live="polite"
              data-anim="wipe"
              data-delay="1"
              className="absolute top-[87.5%] right-[13.103%] flex flex-col gap-1 bg-cream px-3.5 py-2.5 whitespace-nowrap sm:px-[18px] sm:py-3.5"
            >
              <p className="text-[10px] leading-[1.35] font-medium tracking-[0.2em] text-bronze uppercase sm:text-[11px]">
                {current.number} · {current.moment}
              </p>
              <p className="font-serif text-lg leading-[1.2] font-medium text-heading sm:text-[22px]">{current.name}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
