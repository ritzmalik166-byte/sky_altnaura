import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ABOUT } from "../data/home-content";
import { BeliefCards } from "./BeliefCards";

/** 10 About SKYA: brand statement, founder note and four beliefs. */
export function AboutSection() {
  return (
    <section id="about" className="bg-sand py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-14 lg:gap-[72px]">
        {/* Top */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-20">
          <div className="flex flex-col items-start gap-7 lg:w-[48.4375%] lg:shrink-0">
            <Image
              src="/images/home/icons/star-about.svg"
              alt=""
              aria-hidden
              data-anim="spin"
              data-turn="225"
              width={64}
              height={64}
              className="size-12 sm:size-16"
            />
            <SectionLabel wide>{ABOUT.label}</SectionLabel>
            <DisplayHeading
              lead={ABOUT.lead}
              accent={ABOUT.accent}
              className="text-h93 leading-[0.98] tracking-[-0.01em]"
            />
          </div>

          <figure className="flex flex-col gap-7 lg:flex-1 lg:pt-24">
            <blockquote data-anim="ink" className="font-serif text-2xl leading-[1.35] font-medium text-heading italic sm:text-[32px]">
              {ABOUT.founderNote}
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-clay text-[9px] text-muted">
                Photo
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-base leading-[1.35] font-medium text-heading">{ABOUT.founderName}</span>
                <span className="text-sm leading-[1.35] text-muted">{ABOUT.founderTitle}</span>
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Four beliefs */}
        <BeliefCards beliefs={ABOUT.beliefs} />

        {/* Footer row */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p data-anim="lines" className="text-sm leading-[1.35] text-muted">{ABOUT.footnote}</p>
          <Button href="/#about" variant="navy" arrow>
            Know SKYA
          </Button>
        </div>
      </Container>
    </section>
  );
}
