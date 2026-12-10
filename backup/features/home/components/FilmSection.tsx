"use client";

import Image from "next/image";
import { useState } from "react";
import { PiPlayFill } from "react-icons/pi";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { FILM_CHAPTERS } from "../data/home-content";

const FILM_DURATION = "01:15";

/** Gold corner marks drawn on the video frame. */
function FrameCorners() {
  const corner = "absolute size-6 border-gold/80 md:size-9";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-4 md:inset-6">
      <span className={cn(corner, "left-0 top-0 border-l border-t")} />
      <span className={cn(corner, "right-0 top-0 border-r border-t")} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(corner, "bottom-0 right-0 border-b border-r")} />
    </div>
  );
}

export function FilmSection() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const chapter = FILM_CHAPTERS[chapterIndex];

  return (
    <section
      id="the-film"
      aria-labelledby="film-title"
      className="bg-ink py-20 text-cream md:py-28 xl:pb-[140px] xl:pt-[137px]"
    >
      <Container>
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow index="07" label="The Film" tone="dark" />
            <SectionHeading
              id="film-title"
              xlSize={68}
              title="Before a place"
              accent="becomes a home."
              tone="dark"
              className="mt-7"
            />
          </div>
          <p className="text-[12px] uppercase tracking-[0.24em] text-mist md:text-[13px] lg:mb-2">
            75 seconds · Captions available
          </p>
        </header>

        {/* Poster frame. Hook the play button up to the film once the video file is supplied. */}
        <div className="relative mt-10 aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:mt-[33px] lg:aspect-[1280/540]">
          <Image
            src="/images/home/film-poster-terrace.jpg"
            alt="Poster frame of the SKYA film: glass-walled terrace with a floating timber staircase beside the pool"
            title="SKYA corporate film poster"
            fill
            sizes="(min-width: 1440px) 1280px, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-navy/30" />
          <FrameCorners />

          <p className="absolute left-7 top-7 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] text-cream/85 md:left-[58px] md:top-[54px] md:text-[12px]">
            <span className="size-2 rounded-full bg-gold" />
            SKYA · Corporate film
          </p>
          <span className="absolute right-7 top-7 hidden rounded-full bg-navy/80 px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-cream sm:block md:right-[60px] md:top-[46px] md:text-[11px]">
            Poster frame
          </span>

          <button
            type="button"
            aria-label="Play the SKYA ALTURA film"
            className="group absolute left-1/2 top-1/2 flex size-[96px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 md:size-[150px]"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:scale-105 md:size-[112px]">
              <PiPlayFill aria-hidden="true" className="size-5 md:size-6" />
            </span>
          </button>

          <p className="absolute bottom-7 left-7 text-[11px] tracking-[0.16em] text-cream/85 md:bottom-[44px] md:left-[60px] md:text-[13px]">
            {chapter.time} / {FILM_DURATION}
          </p>
        </div>

        {/* Chapters */}
        <ol
          data-lenis-prevent-touch
          className="-mx-5 mt-10 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {FILM_CHAPTERS.map((item, index) => {
            const isActive = index === chapterIndex;
            return (
              <li key={item.time} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
                <button
                  type="button"
                  onClick={() => setChapterIndex(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="group block w-full text-left"
                >
                  <span
                    className={cn(
                      "relative block aspect-[246/104] overflow-hidden border-2 transition-colors",
                      isActive ? "border-gold" : "border-transparent",
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1440px) 246px, (min-width: 1024px) 19vw, 46vw"
                      className={cn(
                        "object-cover transition-opacity",
                        isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
                      )}
                    />
                  </span>
                  <span className="mt-3.5 flex items-baseline gap-3">
                    <span className="text-[11px] tracking-[0.14em] text-gold md:text-[12px]">
                      {item.time}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[17px] md:text-[20px]",
                        isActive ? "text-cream" : "text-slate",
                      )}
                    >
                      {item.title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
