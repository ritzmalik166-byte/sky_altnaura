"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { FAQ } from "../data/home-content";

const EASE = [0.19, 1, 0.22, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 09 Clear answers (FAQ): single-open accordion, treated like a drawing ledger.
 * Scroll: each entry is drafted as a gold hairline, then drops open from it like a
 *   drawer ("ledger" preset in ScrollChoreography), its numeral rising in.
 * Open: navy rolls down the card like a blind, a gold rule runs down its left edge,
 *   the plus turns into a minus inside a gold disc and the answer rises out of a mask.
 * Desktop: the intro column stays in view with a rolling "02 / 06" counter.
 */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const total = FAQ.items.length;

  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="bg-cream py-20 md:py-28 lg:py-[150px]">
        <Container className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-24">
          <div className="flex flex-col items-start gap-7 lg:sticky lg:top-32 lg:w-[32.8125%] lg:shrink-0">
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

            {/* Rolling index of the open question (desktop) */}
            <div aria-hidden className="mt-6 hidden w-full max-w-[320px] lg:block">
              <div className="flex items-end gap-3 font-serif leading-none text-heading [font-variant-numeric:lining-nums]">
                <span className="relative inline-block h-[1em] w-[1.15em] overflow-hidden text-[64px] font-medium">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={open ?? "none"}
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="absolute inset-0"
                    >
                      {open === null ? "00" : pad(open + 1)}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="pb-[0.3em] text-xl text-pebble italic">/ {pad(total)}</span>
              </div>
              <div className="mt-5 flex gap-1.5">
                {FAQ.items.map((item, index) => (
                  <span key={item.question} className="relative h-px flex-1 overflow-hidden bg-pebble/40">
                    <motion.span
                      className="absolute inset-0 bg-gold"
                      initial={false}
                      animate={{ scaleX: open === index ? 1 : 0 }}
                      style={{ originX: open === index ? 0 : 1 }}
                      transition={{ duration: 0.8, ease: EASE }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ul data-anim="ledger" className="flex flex-col gap-3 lg:flex-1">
            {FAQ.items.map((item, index) => {
              const isOpen = open === index;
              const buttonId = `${baseId}-q${index}`;
              const panelId = `${baseId}-a${index}`;

              return (
                <li key={item.question} data-anim-item className="relative overflow-hidden rounded-md bg-sand">
                  {/* Hairline the entry is drafted from on scroll */}
                  <span aria-hidden className="absolute inset-x-0 top-0 z-[1] h-px bg-gold/50" />

                  {/* Navy blind: rolls down when opening, back up when closing */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-navy"
                    initial={false}
                    animate={{ scaleY: isOpen ? 1 : 0 }}
                    style={{ originY: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.75, ease: EASE }}
                  />
                  {/* Gold rule down the left edge of the open entry */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-y-0 left-0 z-[1] w-[2px] bg-gold"
                    initial={false}
                    animate={{ scaleY: isOpen ? 1 : 0 }}
                    style={{ originY: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: isOpen ? 0.2 : 0 }}
                  />

                  <h3 className="relative">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className={cn(
                        "group flex w-full items-start gap-4 px-5 pt-5 text-left transition-[padding] duration-500 sm:gap-6 sm:px-7 sm:pt-6",
                        isOpen ? "pb-3.5" : "pb-5 sm:pb-6",
                      )}
                    >
                      <span className="inline-flex w-7 shrink-0 overflow-hidden pt-[0.3em] font-serif text-lg leading-none text-gold italic [font-variant-numeric:lining-nums] sm:w-8 sm:text-xl">
                        <span data-ledger-num className="block">
                          {pad(index + 1)}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-serif text-[21px] leading-[1.25] font-medium transition-[color,translate] duration-500 sm:text-[26px]",
                          isOpen ? "text-cream" : "text-heading group-hover:translate-x-1.5",
                        )}
                      >
                        {item.question}
                      </span>

                      {/* Plus → minus inside a disc that fills with gold */}
                      <span
                        aria-hidden
                        className={cn(
                          "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-[border-color,rotate] duration-500",
                          isOpen ? "border-gold" : "border-pebble group-hover:rotate-90",
                        )}
                      >
                        <motion.span
                          className="absolute inset-0 rounded-full bg-gold"
                          initial={false}
                          animate={{ scale: isOpen ? 1 : 0 }}
                          transition={{ duration: 0.55, ease: EASE }}
                        />
                        <span
                          className={cn(
                            "absolute h-px w-3.5 transition-colors duration-500",
                            isOpen ? "bg-navy" : "bg-heading",
                          )}
                        />
                        <motion.span
                          className={cn(
                            "absolute h-3.5 w-px transition-colors duration-500",
                            isOpen ? "bg-navy" : "bg-heading",
                          )}
                          initial={false}
                          animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                          transition={{ duration: 0.5, ease: EASE }}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "relative grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <motion.p
                        initial={false}
                        animate={isOpen ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
                        transition={{ duration: isOpen ? 0.8 : 0.3, ease: EASE, delay: isOpen ? 0.25 : 0 }}
                        className="pr-5 pb-6 pl-[4rem] text-base leading-[1.65] text-cream/80 sm:pr-7 sm:pl-[5.25rem] sm:text-[17px]"
                      >
                        {item.answer}
                      </motion.p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </MotionConfig>
  );
}
