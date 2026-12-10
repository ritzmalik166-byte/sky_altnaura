"use client";

import Image from "next/image";
import { useState } from "react";
import { PiArrowRight } from "react-icons/pi";
import { Container } from "@/components/ui/Container";
import { ImageTag } from "@/components/ui/ImageTag";
import { PillLink } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { AMENITIES } from "../data/home-content";

export function AmenitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = AMENITIES[activeIndex];

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-title"
      className="bg-navy py-20 text-cream md:py-28 xl:pb-[160px] xl:pt-[147px]"
    >
      <Container>
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow index="05" label="Amenities" tone="dark" />
            <SectionHeading
              id="amenities-title"
              xlSize={64}
              title="Grouped by how"
              accent="your day uses them."
              tone="dark"
              className="mt-7"
            />
          </div>
          <PillLink
            href="/amenities"
            title="View all amenities"
            variant="outlineGold"
            withArrow
            className="self-start lg:mb-2 lg:self-auto"
          >
            View all amenities
          </PillLink>
        </header>

        <div className="mt-12 grid gap-14 lg:mt-[73px] lg:grid-cols-[620fr_580fr] lg:gap-12 xl:gap-[80px]">
          {/* Amenity list */}
          <ul className="border-t border-white/10 lg:mt-[55px]">
            {AMENITIES.map((amenity, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={amenity.id} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className="group flex w-full items-center gap-4 py-6 text-left md:gap-6 md:py-[26px]"
                  >
                    <span
                      className={cn(
                        "w-6 shrink-0 font-serif text-[16px] italic md:text-[18px]",
                        isActive ? "text-gold" : "text-slate",
                      )}
                    >
                      {amenity.id}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block font-serif text-[28px] leading-[1.1] transition-colors duration-300 md:text-[40px] lg:text-[30px] xl:text-[44px]",
                          isActive
                            ? "text-champagne"
                            : "text-cream/55 group-hover:text-cream/80",
                        )}
                      >
                        {amenity.name}
                      </span>
                      {isActive && (
                        <span className="mt-1.5 block text-[14px] text-mist md:text-[15px]">
                          {amenity.usage}
                        </span>
                      )}
                    </span>

                    <span
                      className={cn(
                        "hidden text-[12px] uppercase tracking-[0.24em] sm:block md:text-[13px] lg:hidden xl:block",
                        isActive ? "text-cream/85" : "text-slate",
                      )}
                    >
                      {amenity.time}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy transition-[opacity,transform] duration-300",
                        isActive ? "scale-100 opacity-100" : "hidden",
                      )}
                    >
                      <PiArrowRight className="size-4" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Image stack, placed in percentages of the 580×639 design box */}
          <div className="relative mx-auto aspect-[580/639] w-full max-w-[580px]">
            <div className="absolute left-[41.4%] top-0 h-[68.7%] w-[58.6%] overflow-hidden">
              <Image
                src="/images/home/amenity-gym.jpg"
                alt="Fitness studio with treadmills, bikes and strength equipment"
                title="Fitness studio"
                fill
                sizes="(min-width: 1440px) 340px, (min-width: 1024px) 24vw, 58vw"
                className="object-cover grayscale"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-navy/45" />
            </div>

            <div
              aria-hidden="true"
              className="absolute left-[4.1%] top-[14.9%] h-[72.6%] w-[72.4%] border border-gold/60"
            />

            <div className="absolute left-0 top-[18.8%] h-[81.2%] w-[72.4%] overflow-hidden">
              <Image
                src="/images/home/amenity-pool.jpg"
                alt="Resort-style swimming pool lit up at dusk beside the clubhouse"
                title="Swimming pool at dusk"
                fill
                sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, 72vw"
                className="object-cover"
              />
              <ImageTag className="absolute left-5 top-5">Conceptual</ImageTag>
            </div>

            <div className="absolute left-[71%] top-[51.8%] aspect-square w-[25.2%] overflow-hidden rounded-full border-[6px] border-navy">
              <Image
                src="/images/home/amenity-spa.jpg"
                alt="Relaxing spa massage with aromatic oil"
                title="Spa"
                fill
                sizes="146px"
                className="object-cover"
              />
            </div>

            <div
              aria-live="polite"
              className="absolute left-[51.7%] top-[87.5%] bg-cream px-4 py-3 text-heading md:px-[18px] md:py-3.5"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze md:text-[11px]">
                {active.id} · {active.time}
              </p>
              <p className="mt-1 whitespace-nowrap font-serif text-[18px] md:text-[22px]">
                {active.name}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
