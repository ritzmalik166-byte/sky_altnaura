"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { ImageTag } from "@/components/ui/ImageTag";
import { PillLink } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { CONFIGURATIONS } from "../data/home-content";
import { FloorPlan } from "./FloorPlan";

export function ResidencesSection() {
  const [activeId, setActiveId] = useState<string>(CONFIGURATIONS[0].id);
  const active =
    CONFIGURATIONS.find((config) => config.id === activeId) ?? CONFIGURATIONS[0];

  const specs = [
    { label: "Carpet area", value: active.carpetArea },
    { label: "Layout", value: active.layout },
    { label: "Outdoor space", value: active.outdoorSpace },
    { label: "Price", value: active.price },
  ];

  return (
    <section
      id="residences"
      aria-labelledby="residences-title"
      className="bg-cream py-20 md:py-28 xl:pb-[150px] xl:pt-[150px]"
    >
      <Container>
        <header className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <SectionEyebrow index="04" label="Residences" />
            <SectionHeading
              id="residences-title"
              xlSize={65}
              title="Homes planned around"
              accent="how you live."
              className="mt-7"
            />
          </div>

          {/* Configuration tabs */}
          <div
            role="tablist"
            aria-label="Configurations"
            data-lenis-prevent-touch
            className="flex max-w-full self-start overflow-x-auto rounded-full bg-sand p-1 xl:mb-1 xl:self-auto"
          >
            {CONFIGURATIONS.map((config) => {
              const isActive = config.id === activeId;
              return (
                <button
                  key={config.id}
                  type="button"
                  role="tab"
                  id={`tab-${config.id}`}
                  aria-selected={isActive}
                  aria-controls="configuration-panel"
                  onClick={() => setActiveId(config.id)}
                  className={cn(
                    "h-12 shrink-0 rounded-full px-5 text-[14px] tracking-[0.04em] transition-colors md:px-[22px] md:text-[15px]",
                    isActive ? "bg-navy text-cream" : "text-body hover:text-heading",
                  )}
                >
                  {config.name}
                </button>
              );
            })}
          </div>
        </header>

        <div
          id="configuration-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-12 grid overflow-hidden rounded-md border border-stone lg:mt-[48px] lg:grid-cols-2"
        >
          <div className="relative bg-linen px-4 pb-16 pt-6 md:px-10 lg:p-0">
            <FloorPlan className="mx-auto h-auto w-full max-w-[640px]" />
            <ImageTag tone="light" className="absolute bottom-6 left-6">
              Artist&apos;s impression
            </ImageTag>
          </div>

          <div className="bg-white px-6 py-10 md:px-14 md:py-14 xl:pl-14 xl:pr-8 xl:pt-[66px]">
            <h3 className="font-serif text-[36px] leading-tight text-heading md:text-[52px]">
              {active.name}
            </h3>

            <dl className="mt-8 grid max-w-[440px] grid-cols-2 border-t border-stone">
              {specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={cn(
                    "py-5 pr-2",
                    index < 2 && "border-b border-stone",
                  )}
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-bronze md:text-[12px]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-[16px] text-heading md:text-[20px]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-[16px] leading-[1.6] text-body md:text-[18px]">
              {active.note}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink
                href="/#enquire"
                title="Request detailed plans"
                variant="navy"
                withArrow
              >
                Request detailed plans
              </PillLink>
              <PillLink
                href="/brochure.pdf"
                title="Download the SKYA ALTURA brochure"
                variant="outlineLight"
              >
                Download brochure
              </PillLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
