"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { FAQ } from "../data/home-content";

/** 11 Clear answers (FAQ): single-open accordion; the open item turns navy. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="bg-cream py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex flex-col items-start gap-7 lg:w-[32.8125%] lg:shrink-0">
          <SectionLabel wide>{FAQ.label}</SectionLabel>
          <DisplayHeading
            lead={FAQ.lead}
            accent={FAQ.accent}
            inline
            className="max-w-[420px] text-h50 leading-[1.12] tracking-[-0.01em]"
          />
          <Button href="/#enquire" variant="outline-ink" arrow>
            Ask our team
          </Button>
        </div>

        <ul data-anim="louvres" className="flex flex-col gap-3 lg:flex-1">
          {FAQ.items.map((item, index) => {
            const isOpen = open === index;
            const buttonId = `${baseId}-q${index}`;
            const panelId = `${baseId}-a${index}`;

            return (
              <li
                key={item.question}
                data-anim-item
                className={cn("rounded-md transition-colors duration-500", isOpen ? "bg-navy" : "bg-sand")}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className={cn(
                      "flex w-full items-center justify-between gap-5 px-5 pt-5 text-left transition-[padding] duration-500 sm:px-7 sm:pt-6",
                      isOpen ? "pb-3.5" : "pb-5 sm:pb-6",
                    )}
                  >
                    <span
                      className={cn(
                        "font-serif text-[21px] leading-[1.25] font-medium transition-colors duration-500 sm:text-[26px]",
                        isOpen ? "text-cream" : "text-heading",
                      )}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full border text-xl leading-none transition-colors duration-500",
                        isOpen ? "border-gold bg-gold text-navy" : "border-pebble text-heading",
                      )}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-base leading-[1.65] text-cream/80 sm:px-7 sm:text-[17px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
