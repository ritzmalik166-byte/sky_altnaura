"use client";

import Image from "next/image";
import { useState } from "react";
import { PiPlus } from "react-icons/pi";
import { Container } from "@/components/ui/Container";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { DAY_MOMENTS } from "../data/home-content";

export function DayAtAlturaSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progress = ((activeIndex + 1) / DAY_MOMENTS.length) * 100;

  return (
    <section
      aria-labelledby="day-title"
      className="bg-sand py-20 md:py-28 xl:pb-[150px] xl:pt-[147px]"
    >
      <Container>
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow index="03" label="A Day at Altura" />
            <SectionHeading
              id="day-title"
              xlSize={69}
              title="Everyday life"
              accent="at ALTURA."
              className="mt-7"
            />
          </div>
          <p className="max-w-[380px] text-[16px] leading-[1.75] text-body md:text-[17px] lg:mb-3">
            Hover or tap a moment to open it. One home, seen across a single
            day.
          </p>
        </header>

        {/* Mobile: swipeable cards. Desktop: expanding panels. */}
        <ul
          data-lenis-prevent-touch
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10 lg:mx-0 lg:mt-[60px] lg:h-[600px] lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {DAY_MOMENTS.map((moment, index) => {
            const isActive = activeIndex === index;
            return (
              <li
                key={moment.id}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  "relative h-[460px] w-[82%] shrink-0 snap-start overflow-hidden transition-[flex-grow] duration-700 ease-out sm:w-[60%] md:h-[540px] lg:h-full lg:w-auto lg:min-w-0 lg:basis-0",
                  isActive ? "lg:grow-[722]" : "lg:grow-[172]",
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  aria-expanded={isActive}
                  aria-label={`${moment.label}: ${moment.caption}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
                />

                <Image
                  src={moment.image}
                  alt={moment.alt}
                  title={moment.label}
                  fill
                  sizes="(min-width: 1440px) 722px, (min-width: 1024px) 50vw, 82vw"
                  className="object-cover"
                />

                {/* Shade: light on the open panel, heavy on closed ones */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 transition-colors duration-700",
                    isActive
                      ? "bg-[linear-gradient(0deg,rgba(14,23,38,0.85)_0%,rgba(14,23,38,0)_45%)]"
                      : "bg-[linear-gradient(0deg,rgba(14,23,38,0.85)_0%,rgba(14,23,38,0)_45%)] lg:bg-navy/55",
                  )}
                />

                {isActive && (
                  <div className="absolute left-6 top-6 hidden lg:block">
                    <ImageTag>Conceptual</ImageTag>
                  </div>
                )}

                {/* Number + open icon */}
                <div
                  className={cn(
                    "absolute inset-x-6 top-6 flex items-center justify-between",
                    isActive && "lg:justify-end",
                  )}
                >
                  <span className="font-serif text-[24px] italic text-champagne">
                    {moment.id}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden size-10 items-center justify-center rounded-full border border-cream/70 text-cream",
                      !isActive && "lg:flex",
                    )}
                  >
                    <PiPlus className="size-4" />
                  </span>
                </div>

                {/* Vertical time on closed panels */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 text-[13px] tracking-[0.3em] text-cream [writing-mode:vertical-rl]",
                    !isActive && "lg:block",
                  )}
                >
                  {moment.time}
                </span>

                {/* Caption */}
                <div
                  className={cn(
                    "absolute inset-x-6 bottom-8 transition-opacity duration-500 md:inset-x-10 md:bottom-10",
                    isActive ? "opacity-100 delay-300" : "lg:pointer-events-none lg:opacity-0",
                  )}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-cream/75 md:text-[13px]">
                    {moment.label}
                  </p>
                  <p className="mt-3 max-w-[540px] font-serif text-[28px] leading-[1.15] text-cream md:text-[40px]">
                    {moment.caption}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Progress through the day */}
        <div
          role="progressbar"
          aria-label="Moment of the day"
          aria-valuemin={1}
          aria-valuemax={DAY_MOMENTS.length}
          aria-valuenow={activeIndex + 1}
          className="mt-[47px] hidden h-0.5 bg-stone lg:block"
        >
          <div
            className="h-full bg-gold transition-[width] duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Container>
    </section>
  );
}
