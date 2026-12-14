import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HERO } from "../data/home-content";

/** Vertical facade panes (percent insets from each side, with a hair of overlap so no seam shows at rest). */
const PANE_COUNT = 7;
const PANES = Array.from({ length: PANE_COUNT }, (_, index) => ({
  left: Number(((index * 100) / PANE_COUNT - 0.04).toFixed(3)),
  right: Number((100 - ((index + 1) * 100) / PANE_COUNT - 0.04).toFixed(3)),
}));

/** 01 Hero · cinematic full-bleed. */
export function HeroSection() {
  return (
    <section
      id="top"
      data-hero
      aria-label="SKYA ALTURA introduction"
      className="relative h-svh min-h-[640px] overflow-hidden bg-navy md:min-h-[760px]"
    >
      {/*
        The photo is cut into vertical panes, like a building facade. Each pane shows
        its own strip of the same picture, so at rest they read as one image; the
        intro opens them out of a gold horizon line and the scroll splits them apart.
        Slightly oversized so the pointer parallax never shows an edge.
      */}
      <div data-hero-part="media" data-hero-intro className="absolute -inset-[2%]">
        {PANES.map((pane, index) => (
          <div
            key={index}
            data-hero-pane
            data-l={pane.left}
            data-r={pane.right}
            style={{ clipPath: `inset(0% ${pane.right}% 0% ${pane.left}%)` }}
            className="absolute inset-0 overflow-hidden"
          >
            <Image
              src={HERO.image.src}
              alt={index === 0 ? HERO.image.alt : ""}
              title={index === 0 ? HERO.image.title : undefined}
              aria-hidden={index > 0}
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              sizes="104vw"
              className="object-cover will-change-transform"
            />
          </div>
        ))}
        {/* Seams between panes, drawn during the intro */}
        {PANES.slice(1).map((pane) => (
          <span
            key={pane.left}
            aria-hidden
            data-hero-seam
            style={{ left: `${pane.left + 0.04}%` }}
            className="absolute inset-y-0 w-px scale-y-0 bg-champagne/40"
          />
        ))}
      </div>

      {/* Gold horizon the facade opens out of (intro only) */}
      <span
        aria-hidden
        data-hero-part="horizon"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] h-px scale-x-0 bg-gold"
      />

      {/* Scrims: left wash + top/bottom fade */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,23,38,0.88)_0%,rgba(14,23,38,0.55)_40%,rgba(14,23,38,0.05)_70%,rgba(14,23,38,0)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,23,38,0.7)_0%,rgba(14,23,38,0)_16%,rgba(14,23,38,0)_72%,rgba(14,23,38,0.9)_100%)]"
      />

      {/*
        Inset champagne frame, built from four edges so the intro can trace it
        clockwise from the top-left corner: top → right → bottom → left.
      */}
      <div
        aria-hidden
        data-hero-part="frame"
        data-hero-intro
        className="pointer-events-none absolute inset-3 sm:inset-6"
      >
        <span data-frame-edge="top" className="absolute inset-x-0 top-0 h-px origin-left bg-gold/35" />
        <span data-frame-edge="right" className="absolute inset-y-0 right-0 w-px origin-top bg-gold/35" />
        <span data-frame-edge="bottom" className="absolute inset-x-0 bottom-0 h-px origin-right bg-gold/35" />
        <span data-frame-edge="left" className="absolute inset-y-0 left-0 w-px origin-bottom bg-gold/35" />
      </div>

      <div
        data-hero-part="copy"
        className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-7 pb-8 sm:px-12 sm:pb-[57px] xl:px-[104px]">
        <div className="mb-10 flex flex-col items-start gap-6 sm:mb-14 sm:gap-[30px]">
          <p data-hero-part="eyebrow" data-hero-intro className="flex items-center gap-3.5">
            <Image src="/images/home/icons/star-eyebrow.svg" alt="" aria-hidden width={14} height={14} className="size-3.5" />
            <span className="text-[11px] leading-none font-medium tracking-[0.28em] text-champagne uppercase sm:text-xs">
              {HERO.eyebrow}
            </span>
          </p>

          <h1 data-hero-part="title" data-hero-intro className="max-w-[900px] font-serif text-hero leading-[0.86] font-medium tracking-[-0.02em] text-cream">
            <span className="block">{HERO.lead}</span>
            <em className="block font-medium text-champagne italic">{HERO.accent}</em>
          </h1>

          <div
            data-hero-part="actions"
            data-hero-intro
            className="flex flex-wrap items-center gap-x-[22px] gap-y-4 pt-2 sm:pt-3.5"
          >
            <Button href="/#project" variant="cream" size="lg" arrow title="Discover SKYA ALTURA">
              Discover SKYA ALTURA
            </Button>
            <Link
              href="/#film"
              title="Watch the film"
              className="group flex items-center gap-3 text-[12px] leading-none font-medium tracking-[0.16em] text-cream uppercase sm:text-[13px]"
            >
              <Image
                src="/images/home/icons/play-ring-light.svg"
                alt=""
                aria-hidden
                width={58}
                height={58}
                className="size-[58px] transition-transform duration-300 group-hover:scale-105"
              />
              Watch the film
            </Link>
          </div>
        </div>

        <div
          data-hero-part="meta"
          data-hero-intro
          className="flex items-center justify-between gap-6 text-[10px] leading-none font-medium tracking-[0.2em] text-cream/60 uppercase sm:text-[11px]">
          <p>{HERO.rera}</p>
          <p className="flex items-center gap-3">
            Scroll
            <span aria-hidden className="relative h-px w-12 overflow-hidden bg-gold/30">
              <span className="absolute inset-0 animate-scroll-cue bg-gold" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
