"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { DESIGN_DETAILS } from "../data/home-content";

const BEDROOM_IMAGE = "/images/home/detail-master-bedroom.jpg";

/**
 * Dashed connectors from each hotspot to its round crop.
 * Coordinates are in the 1280×720 design box (only drawn on desktop).
 */
const CONNECTORS = [
  { x1: 490, y1: 161, x2: 778, y2: 112 },
  { x1: 318, y1: 512, x2: 778, y2: 356 },
  { x1: 622, y1: 442, x2: 790, y2: 548 },
];

/** Vertical position of each detail row inside the 720px-tall design box. */
const ROW_TOPS = ["3.6%", "37.5%", "71.4%"];

export function DesignDetailSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="design-thinking"
      aria-labelledby="design-thinking-title"
      className="bg-navy py-20 text-cream md:py-28 xl:pb-[148px] xl:pt-[147px]"
    >
      <Container>
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow index="02" label="Design Thinking" tone="dark" />
            <SectionHeading
              id="design-thinking-title"
              xlSize={68}
              title="The thought behind"
              accent="the detail."
              tone="dark"
              className="mt-7"
            />
          </div>
          <p className="max-w-[400px] text-[16px] leading-[1.75] text-mist md:text-[17px] lg:mb-3">
            Every decision at ALTURA starts with an everyday question and ends
            with a benefit you can verify. Look closer at each one.
          </p>
        </header>

        <div className="relative mt-14 lg:mt-[76px] lg:aspect-[1280/720]">
          {/* Bedroom photo with numbered hotspots */}
          <div className="relative aspect-[700/720] w-full lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[54.7%]">
            <Image
              src={BEDROOM_IMAGE}
              alt="Master bedroom with an upholstered bed, brass chandelier and floor-length curtains"
              title="Master bedroom"
              fill
              sizes="(min-width: 1440px) 700px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <ImageTag className="absolute left-5 top-5">Conceptual</ImageTag>

            {DESIGN_DETAILS.map((detail, index) => (
              <button
                key={detail.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show detail ${index + 1}: ${detail.question}`}
                aria-pressed={activeIndex === index}
                style={{ left: `${detail.hotspot.x}%`, top: `${detail.hotspot.y}%` }}
                className={cn(
                  "absolute flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-[14px] font-medium text-navy transition-transform duration-300",
                  activeIndex === index && "scale-110 ring-4 ring-gold/30",
                )}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {/* Dashed connector lines (desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1280 720"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {CONNECTORS.map((line, index) => (
              <line
                key={index}
                {...line}
                stroke="#c6a46a"
                strokeOpacity={activeIndex === index ? 0.9 : 0.45}
                strokeWidth={1}
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Questions with round zoomed crops */}
          <ol className="mt-12 flex flex-col gap-8 lg:mt-0">
            {DESIGN_DETAILS.map((detail, index) => {
              const isActive = activeIndex === index;
              return (
                <li
                  key={detail.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  style={{ "--row-top": ROW_TOPS[index] } as CSSProperties}
                  className="flex items-center gap-6 lg:absolute lg:left-[60.5%] lg:right-0 xl:right-[-6%] lg:top-[var(--row-top)] lg:h-[25.3%] lg:gap-[2.2vw] xl:gap-7"
                >
                  <div
                    className={cn(
                      "relative aspect-square w-24 shrink-0 overflow-hidden rounded-full border-2 transition-colors duration-300 md:w-32 lg:h-full lg:w-auto",
                      isActive ? "border-gold" : "border-white/15",
                    )}
                  >
                    <Image
                      src={BEDROOM_IMAGE}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 182px, 128px"
                      style={{ transformOrigin: detail.focus }}
                      className="scale-[2.8] object-cover"
                    />
                  </div>

                  <div>
                    <p className="font-serif text-[18px] italic text-gold">
                      {detail.id}
                    </p>
                    <h3 className="mt-1 font-serif text-[24px] leading-[1.15] md:text-[30px] xl:text-[34px]">
                      {detail.question}
                    </h3>
                    <dl className="mt-3 space-y-1 text-[14px] text-mist md:text-[15px]">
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
      </Container>
    </section>
  );
}
