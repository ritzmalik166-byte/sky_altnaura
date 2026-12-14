"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { EVERYDAY } from "../data/home-content";

/**
 * 05 Everyday life · expanding panels.
 * Desktop: four vertical panels in a row; the open one takes 722 / 1238 of the
 * width (the Figma ratio) and the rest share the remainder. Mobile: stacked rows.
 */
export function DayAtAlturaSection() {
  const [active, setActive] = useState(0);
  const { moments } = EVERYDAY;

  return (
    <section id="everyday-life" className="bg-sand py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-10 lg:gap-14">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <SectionLabel>{EVERYDAY.label}</SectionLabel>
            <DisplayHeading
              lead={EVERYDAY.lead}
              accent={EVERYDAY.accent}
              className="max-w-[600px] text-h68 leading-[1.04] tracking-[-0.005em]"
            />
          </div>
          <p data-anim="lines" className="max-w-[380px] text-base leading-[1.65] text-body sm:text-[17px] lg:w-[29.6875%] lg:shrink-0">
            {EVERYDAY.intro}
          </p>
        </div>

        {/* Panels */}
        <div data-anim="blinds" className="flex flex-col gap-3.5 md:h-[480px] md:flex-row lg:h-[600px]">
          {moments.map((moment, index) => {
            const isOpen = index === active;
            const label = `${moment.time}  ·  ${moment.name}`;

            return (
              <button
                key={moment.number}
                type="button"
                data-anim-item
                aria-expanded={isOpen}
                aria-label={`${label}: ${moment.caption}`}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                style={{ "--grow": isOpen ? 722 : 172 } as CSSProperties}
                className={cn(
                  "relative block shrink-0 overflow-hidden md:shrink md:basis-0 md:grow-(--grow) text-left transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:h-full",
                  isOpen ? "h-[420px] sm:h-[480px]" : "h-[88px]",
                )}
              >
                <Image
                  src={moment.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1440px) 722px, (min-width: 768px) 56vw, 100vw"
                  className={cn("object-cover transition-transform duration-[1.2s]", isOpen ? "scale-100" : "scale-105")}
                />

                {/* Overlays: bottom gradient when open, flat tint when closed */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 bg-[linear-gradient(180deg,rgba(14,23,38,0)_45%,rgba(14,23,38,0.85)_100%)] transition-opacity duration-700",
                    isOpen ? "opacity-100" : "opacity-0",
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 bg-navy/55 transition-opacity duration-700",
                    isOpen ? "opacity-0" : "opacity-100",
                  )}
                />

                {/* Number: top-left when closed, top-right when open. Tablets show it on the open panel only. */}
                <span
                  className={cn(
                    "absolute top-7 font-serif text-[26px] leading-[1.2] font-medium text-champagne italic transition-[left,opacity] duration-700",
                    isOpen ? "left-[calc(100%-64px)]" : "left-6 md:max-lg:opacity-0",
                  )}
                >
                  {moment.number}
                </span>

                {/* Open state */}
                <span className={cn("transition-opacity duration-500", isOpen ? "opacity-100 delay-200" : "opacity-0")}>
                  <ImageTag className="absolute top-6 left-6">Conceptual</ImageTag>
                  <span className="absolute right-6 bottom-8 left-6 block max-w-[560px] sm:right-10 sm:bottom-10 sm:left-10">
                    <span className="block text-[11px] leading-none font-medium tracking-[0.22em] whitespace-pre text-champagne uppercase sm:text-xs">
                      {label}
                    </span>
                    <span className="mt-3 block max-w-[540px] font-serif text-[clamp(26px,2.9167vw,42px)] leading-[1.08] font-medium text-cream">
                      {moment.caption}
                    </span>
                  </span>
                </span>

                {/* Closed state */}
                <span className={cn("transition-opacity duration-300", isOpen ? "opacity-0" : "opacity-100 delay-300")}>
                  <span
                    aria-hidden
                    className="absolute top-6 right-6 flex size-10 items-center justify-center rounded-full border border-cream/60 text-lg leading-none text-cream"
                  >
                    +
                  </span>
                  {/* Vertical label (row layout) */}
                  <span className="absolute bottom-6 left-[62px] hidden text-xs leading-none font-medium tracking-[0.22em] whitespace-pre text-cream uppercase [writing-mode:vertical-rl] md:block">
                    {label}
                  </span>
                  {/* Horizontal label (stacked layout) */}
                  <span className="absolute top-[37px] left-[72px] text-[11px] leading-none font-medium tracking-[0.22em] whitespace-pre text-cream uppercase md:hidden">
                    {label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Day progress */}
        <div data-anim="draw" className="h-0.5 w-full bg-line" aria-hidden>
          <div
            className="h-full bg-gold transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${((active + 1) / moments.length) * 100}%` }}
          />
        </div>
      </Container>
    </section>
  );
}
