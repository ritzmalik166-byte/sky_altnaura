"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { RESIDENCES } from "../data/home-content";
import { FloorPlan } from "./FloorPlan";

/** Details of the chosen configuration swing in like louvre blades. */
const details: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.08 } } };
const blade: Variants = {
  hidden: { rotateX: -80, transformPerspective: 900, transformOrigin: "50% 0%" },
  shown: { rotateX: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/** 06 Residences: configuration switcher + plan card. */
export function ResidencesSection() {
  const [activeId, setActiveId] = useState<string>(RESIDENCES.configurations[0].id);
  const config = RESIDENCES.configurations.find((item) => item.id === activeId) ?? RESIDENCES.configurations[0];

  return (
    <section id="residences" className="bg-cream py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-10 lg:gap-12">
        {/* Header */}
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
          <div className="flex flex-col items-start gap-6">
            <SectionLabel wide>{RESIDENCES.label}</SectionLabel>
            <DisplayHeading
              lead={RESIDENCES.lead}
              accent={RESIDENCES.accent}
              className="max-w-[700px] text-h65 leading-[1.08] tracking-[-0.01em]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Configurations"
            data-anim="wipe"
            data-delay="0.3"
            className="no-scrollbar flex w-full shrink-0 sm:w-auto sm:overflow-x-auto"
          >
            <div className="grid w-full grid-flow-col auto-cols-fr gap-1 rounded-[32px] bg-sand p-1 sm:flex sm:w-auto">
              {RESIDENCES.configurations.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="residence-panel"
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "relative min-h-12 shrink-0 rounded-3xl px-2 py-2 text-[11px] leading-[1.2] font-medium tracking-[0.06em] transition-colors duration-500 sm:h-12 sm:px-[22px] sm:py-0 sm:text-[13px] sm:leading-none sm:tracking-[0.08em] sm:whitespace-nowrap",
                      selected ? "text-cream" : "text-body hover:text-heading",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="residence-tab"
                        aria-hidden
                        transition={{ type: "spring", stiffness: 260, damping: 30 }}
                        className="absolute inset-0 rounded-3xl bg-navy"
                      />
                    )}
                    <span className="relative">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Residence card */}
        <div
          id="residence-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeId}`}
          data-anim="unfold"
          className="flex flex-col overflow-hidden rounded-md border border-line bg-white lg:flex-row"
        >
          <div data-unfold="start" className="relative aspect-[640/580] w-full shrink-0 bg-linen lg:w-[50.08%]">
            <FloorPlan
              key={config.id}
              className="absolute top-[12.069%] left-[12.5%] h-[72.414%] w-[84.375%] max-lg:left-[7.8%]"
            />
            <ImageTag tone="light" className="absolute bottom-6 left-6">
              Artist’s impression
            </ImageTag>
          </div>

          <div data-unfold="end" className="flex flex-1 flex-col">
            <motion.div
              key={config.id}
              initial="hidden"
              animate="shown"
              variants={details}
              className="flex flex-1 flex-col justify-center gap-7 p-6 sm:p-10 lg:p-14"
            >
              <motion.h3
                variants={blade}
                className="font-serif text-[clamp(34px,3.3333vw,48px)] leading-[1.2] font-medium text-heading"
              >
                {config.name}
              </motion.h3>

              <motion.dl variants={blade} className="grid max-w-[440px] grid-cols-2">
                {config.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-1.5 border-t border-line py-[18px] pr-3">
                    <dt className="text-[11px] leading-[1.35] font-medium tracking-[0.2em] text-bronze uppercase">
                      {spec.label}
                    </dt>
                    <dd className="text-base leading-[1.35] text-heading sm:text-[19px]">{spec.value}</dd>
                  </div>
                ))}
              </motion.dl>

              <motion.p variants={blade} className="text-base leading-[1.65] text-body sm:text-[17px]">
                {config.note}
              </motion.p>

              <motion.div variants={blade} className="flex flex-wrap gap-3">
                <Button href="/#enquire" variant="navy" arrow className="sm:px-6!">
                  Request detailed plans
                </Button>
                <Button href="/#enquire" variant="outline-ink" className="sm:px-6!">
                  Download brochure
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
