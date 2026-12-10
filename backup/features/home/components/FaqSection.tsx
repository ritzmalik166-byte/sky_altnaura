"use client";

import { useState } from "react";
import { PiMinus, PiPlus } from "react-icons/pi";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/cn";
import { FAQS } from "../data/home-content";

export function FaqSection() {
  // Index of the open question, or null when all are closed.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) =>
    setOpenIndex((current) => (current === index ? null : index));

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-cream py-20 md:py-28 xl:pb-[150px] xl:pt-[148px]"
    >
      <Container className="grid gap-12 lg:grid-cols-[436fr_764fr] lg:gap-20">
        <div>
          <SectionEyebrow index="09" label="Clear Answers" />
          <h2
            id="faq-title"
            className="mt-7 font-serif text-[40px] leading-[1.05] text-heading md:text-[50px] lg:text-[42px] xl:text-[53px] xl:leading-[1.06]"
          >
            Questions worth <br className="hidden lg:block" />
            asking before <em className="italic text-bronze">choosing</em>{" "}
            <em className="block italic text-bronze lg:inline">your next home.</em>
          </h2>
          <PillLink
            href="/#enquire"
            title="Ask our team a question"
            variant="outlineLight"
            withArrow
            className="mt-10"
          >
            Ask our team
          </PillLink>
        </div>

        <ul className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <li
                key={faq.question}
                className={cn(
                  "rounded-md transition-colors duration-300",
                  isOpen ? "bg-navy text-cream" : "bg-sand text-heading",
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-6 px-5 py-6 text-left md:px-7"
                  >
                    <span className="font-serif text-[21px] leading-[1.25] md:text-[26px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full",
                        isOpen ? "bg-gold text-navy" : "border border-bronze/50",
                      )}
                    >
                      {isOpen ? (
                        <PiMinus className="size-4" />
                      ) : (
                        <PiPlus className="size-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="-mt-1 px-5 pb-[22px] text-[16px] leading-[1.55] text-mist md:px-7 md:text-[18px]">
                      {faq.answer}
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
