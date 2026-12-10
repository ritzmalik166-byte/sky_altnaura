import Image from "next/image";
import Link from "next/link";
import { PiArrowRight, PiPlayFill } from "react-icons/pi";
import { Sparkle } from "@/components/icons/StarMark";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section
      id="the-project"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-navy text-cream md:min-h-[820px] xl:h-[900px]"
    >
      <Image
        src="/images/home/hero-living-room.jpg"
        alt="Open-plan living room at SKYA ALTURA with a timber feature wall, fireplace and kitchen"
        title="SKYA ALTURA living room"
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Darken the photo so the copy stays readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,23,38,0.82)_0%,rgba(14,23,38,0.55)_45%,rgba(14,23,38,0.25)_100%),linear-gradient(0deg,rgba(14,23,38,0.55)_0%,rgba(14,23,38,0)_35%)]"
      />
      {/* Thin gold frame inset from the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-gold/30 md:inset-6"
      />

      <Container className="flex flex-1 flex-col justify-end pb-10 pt-36 md:px-14 md:pb-14 xl:px-[104px] xl:pb-0 xl:pt-0">
        <div className="xl:mt-[367px]">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-champagne md:text-[13px] md:tracking-[0.3em]">
            <Sparkle className="size-3.5 text-gold" />
            A premium residential project by SKYA
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-serif text-[64px] font-normal leading-[0.92] tracking-[-0.02em] md:text-[104px] lg:text-[120px] xl:mt-[22px] xl:text-[144px] xl:leading-[0.9]"
          >
            A higher
            <em className="block italic text-champagne">sense of home.</em>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-6 xl:mt-[42px]">
            <Link
              href="#the-thought"
              title="Discover SKYA ALTURA"
              className="inline-flex h-[52px] items-center gap-3 rounded-full bg-cream px-7 text-[13px] font-medium uppercase tracking-[0.14em] text-navy transition-colors hover:bg-white md:h-[58px] md:px-8 md:text-[14px]"
            >
              Discover SKYA ALTURA
              <PiArrowRight aria-hidden="true" className="size-4" />
            </Link>

            <Link
              href="#the-film"
              title="Watch the SKYA ALTURA film"
              className="group inline-flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.14em] md:text-[14px]"
            >
              <span className="flex size-[52px] items-center justify-center rounded-full border border-cream/70 transition-colors group-hover:bg-cream group-hover:text-navy md:size-[58px]">
                <PiPlayFill aria-hidden="true" className="size-4" />
              </span>
              Watch the film
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.24em] text-cream/60 md:text-[11px] xl:mt-auto xl:pb-[60px]">
          <p>RERA No. [Pending approval]</p>
          <p className="hidden items-center gap-3 sm:flex">
            Scroll
            <span aria-hidden="true" className="h-px w-12 bg-gold" />
          </p>
        </div>
      </Container>
    </section>
  );
}
