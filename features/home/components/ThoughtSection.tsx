import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { THOUGHT } from "../data/home-content";

/**
 * 03 Brand philosophy · layered collage.
 * The collage keeps the Figma 700 × 640 composition and scales with its width;
 * all positions below are percentages of that box.
 */
export function ThoughtSection() {
  return (
    <section id="project" className="bg-cream py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-14 lg:flex-row lg:items-center lg:gap-20">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 sm:gap-[30px] lg:w-[39.0625%] lg:shrink-0">
          <SectionLabel>{THOUGHT.label}</SectionLabel>
          <DisplayHeading
            lead={THOUGHT.lead}
            accent={THOUGHT.accent}
            className="max-w-[520px] text-h72 leading-none tracking-[-0.005em] lg:w-[104%]"
          />
          <p data-anim="ink" className="max-w-[470px] font-serif text-[22px] leading-[1.35] font-medium text-heading italic sm:text-[28px]">
            {THOUGHT.quote}
          </p>
          <p data-anim="lines" className="max-w-[460px] text-base leading-[1.7] text-body sm:text-[17px]">{THOUGHT.body}</p>
          <Link
            href="/#film"
            title="Watch the film"
            className="group flex items-center gap-3.5 text-[13px] leading-none font-medium tracking-[0.16em] text-heading uppercase"
          >
            <Image
              src="/images/home/icons/play-ring-dark.svg"
              alt=""
              aria-hidden
              width={44}
              height={44}
              className="size-11 transition-transform duration-300 group-hover:scale-105"
            />
            Watch the film
          </Link>
        </div>

        {/* Layered collage */}
        <div className="relative aspect-[700/640] w-full lg:flex-1">
          <div
            aria-hidden
            data-anim="frame depth"
            data-speed="-6"
            className="absolute top-0 left-[28.571%] h-[87.5%] w-[71.429%] border border-gold/70"
          />

          <div
            data-anim="blind depth"
            data-from="left"
            data-speed="8"
            className="absolute top-[3.75%] left-[25.143%] h-[87.5%] w-[71.429%] overflow-hidden"
          >
            <Image
              src={THOUGHT.mainImage.src}
              alt={THOUGHT.mainImage.alt}
              title={THOUGHT.mainImage.title}
              fill
              sizes="(min-width: 1440px) 500px, (min-width: 1024px) 35vw, 72vw"
              className="object-cover"
            />
          </div>

          <div
            data-anim="blind depth"
            data-delay="0.35"
            data-speed="-16"
            className="absolute top-[46.5625%] left-[1.714%] h-[51.5625%] w-[37.143%] border-[6px] border-cream sm:border-[12px]">
            <div className="relative size-full">
              <Image
                src={THOUGHT.detailImage.src}
                alt={THOUGHT.detailImage.alt}
                title={THOUGHT.detailImage.title}
                fill
                sizes="(min-width: 1440px) 260px, (min-width: 1024px) 18vw, 38vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Caption plate (right edge lines up with the main image) */}
          <div
            data-anim="wipe depth"
            data-delay="0.9"
            data-speed="22"
            className="absolute top-[84.375%] right-[3.429%] flex flex-col gap-1 bg-navy px-3.5 py-2.5 whitespace-nowrap sm:px-5 sm:py-4">
            <p className="text-[9px] leading-none font-medium tracking-[0.2em] text-gold uppercase sm:text-[11px]">
              {THOUGHT.captionLabel}
            </p>
            <p className="font-serif text-sm leading-[1.2] font-medium text-cream italic sm:text-xl">{THOUGHT.caption}</p>
          </div>

          {/* Vertical side note */}
          <p
            aria-hidden
            data-anim="blind"
            data-from="top"
            data-delay="0.6"
            className="absolute top-[27.1875%] left-[96.571%] hidden text-[10px] leading-none font-medium tracking-[0.24em] whitespace-nowrap text-muted uppercase [writing-mode:vertical-rl] sm:block"
          >
            Conceptual imagery
          </p>

          {/* Large index number */}
          <p
            aria-hidden
            data-anim="depth"
            data-speed="-40"
            className="absolute top-[18.75%] left-[5.714%] font-serif text-[clamp(56px,8.3333vw,120px)] leading-[1.2] font-medium text-gold/25 italic"
          >
            01
          </p>
        </div>
      </Container>
    </section>
  );
}
