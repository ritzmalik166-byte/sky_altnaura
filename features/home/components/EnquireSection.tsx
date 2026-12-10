import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ENQUIRE } from "../data/home-content";
import { EnquireForm } from "./EnquireForm";

/** 12 Enquiry · window frame. */
export function EnquireSection() {
  return (
    <section id="enquire" className="bg-navy py-20 md:py-28 lg:py-[140px]">
      <Container className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">
        {/* Window-frame image with gold sill */}
        <div className="relative mx-auto aspect-[520/700] w-[calc(100%-40px)] max-w-[520px] lg:mx-0 lg:w-[40.625%] lg:max-w-none lg:shrink-0">
          <div data-anim="doors" className="absolute inset-0 overflow-hidden">
            <Image
              src={ENQUIRE.image.src}
              alt={ENQUIRE.image.alt}
              title={ENQUIRE.image.title}
              fill
              sizes="(min-width: 1440px) 520px, (min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,23,38,0)_55%,rgba(14,23,38,0.7)_100%)]" />
          </div>
          <Image
            src="/images/home/icons/window-mullions.svg"
            alt=""
            aria-hidden
            data-anim="frame"
            data-delay="0.9"
            fill
            className="pointer-events-none"
          />
          <div aria-hidden data-anim="draw" data-origin="center" data-delay="0.5" className="absolute -inset-x-5 top-full h-2.5 bg-gold" />

          <blockquote data-anim="lines" data-delay="1.2" className="absolute right-10 bottom-8 left-8 font-serif text-xl leading-[1.25] font-medium text-cream italic sm:bottom-10 sm:left-10 sm:text-[26px]">
            {ENQUIRE.quote.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </blockquote>
          <ImageTag className="absolute top-5 left-5">Conceptual</ImageTag>
        </div>

        {/* Form side */}
        <div className="flex flex-col gap-7 lg:flex-1">
          <SectionLabel tone="dark">{ENQUIRE.label}</SectionLabel>
          <DisplayHeading
            lead={ENQUIRE.lead}
            accent={ENQUIRE.accent}
            tone="dark"
            className="max-w-[640px] text-h76 leading-none"
          />
          <p data-anim="lines" className="max-w-[520px] text-base leading-[1.65] text-cream/78 sm:text-[17px]">{ENQUIRE.intro}</p>
          <EnquireForm />
        </div>
      </Container>
    </section>
  );
}
