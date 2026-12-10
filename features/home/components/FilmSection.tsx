"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { type MouseEvent, useCallback, useState } from "react";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { FILM } from "../data/home-content";
import { FilmModal } from "./FilmModal";

/** Gold corner brackets of the letterbox (one artwork, rotated per corner). */
const CORNERS = [
  "top-3 left-3 sm:top-6 sm:left-6",
  "top-3 right-3 rotate-90 sm:top-6 sm:right-6",
  "right-3 bottom-3 rotate-180 sm:right-6 sm:bottom-6",
  "bottom-3 left-3 -rotate-90 sm:bottom-6 sm:left-6",
];

type Clip = { title: string; time: string; src: string; alt: string };

/** The poster frame (shown first) followed by the five chapters. */
const POSTER: Clip = { title: "Full film", time: "00:00", src: FILM.poster.src, alt: FILM.poster.alt };
const CHAPTERS: Clip[] = FILM.chapters.map((chapter, index) => ({
  title: chapter.title,
  time: chapter.time,
  src: chapter.image,
  alt: `Film chapter ${index + 1}: ${chapter.title}`,
}));

const SCREEN_SIZES = "(min-width: 1440px) 1280px, 100vw";
/** Number of vertical louvre slats in the screen transition. */
const SLATS = 6;
const EASE = [0.76, 0, 0.24, 1] as const;

/** "01:08" → 68 */
const toSeconds = (time: string) => time.split(":").reduce((total, part) => total * 60 + Number(part), 0);

/**
 * Screen transition: the incoming frame is revealed by vertical louvre slats that
 * rise one after another (each slat shows its own strip of the same photo), while
 * the outgoing frame dims and recedes underneath.
 */
function Screen({ clip, previous }: { clip: Clip; previous: Clip | null }) {
  return (
    <div data-letterbox-media className="absolute inset-0 overflow-hidden">
      {previous && (
        <motion.div
          key={`out-${previous.src}`}
          initial={{ scale: 1, filter: "brightness(1)" }}
          animate={{ scale: 1.08, filter: "brightness(0.35)" }}
          transition={{ duration: 1.3, ease: EASE }}
          className="absolute inset-0"
        >
          <Image src={previous.src} alt="" fill sizes={SCREEN_SIZES} className="object-cover" />
        </motion.div>
      )}

      <div key={`in-${clip.src}`} className="absolute inset-0">
        {Array.from({ length: SLATS }, (_, index) => {
          const left = (index * 100) / SLATS;
          const right = 100 - ((index + 1) * 100) / SLATS;
          // Slats overlap by a hair so no seam shows between them.
          const sides = `${Math.max(0, right - 0.05)}% 0% ${Math.max(0, left - 0.05)}%`;
          return (
            <motion.div
              key={index}
              aria-hidden={index > 0}
              initial={previous ? { clipPath: `inset(100% ${sides})` } : false}
              animate={{ clipPath: `inset(0% ${sides})` }}
              transition={{ duration: 1.1, ease: EASE, delay: index * 0.07 }}
              className="absolute inset-0"
            >
              <motion.div
                initial={previous ? { scale: 1.18, y: "6%" } : false}
                animate={{ scale: 1, y: "0%" }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
                className="absolute inset-0"
              >
                <Image
                  src={clip.src}
                  alt={index === 0 ? clip.alt : ""}
                  fill
                  sizes={SCREEN_SIZES}
                  preload={!previous && index === 0}
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          );
        })}
        {/* Gold edge that rides the top of the slats as they rise */}
        {previous && (
          <motion.span
            aria-hidden
            initial={{ top: "100%", opacity: 1 }}
            animate={{ top: "0%", opacity: 0 }}
            transition={{ duration: 1.25, ease: EASE, opacity: { delay: 1.05, duration: 0.3 } }}
            className="absolute inset-x-0 h-px bg-gold/80"
          />
        )}
      </div>
    </div>
  );
}

/**
 * 09 Corporate film · cinematic letterbox with chapter strip.
 * A chapter card brings its frame onto the big screen with a louvre transition;
 * the screen (or its play button) opens the film in a full-screen player.
 */
export function FilmSection() {
  const [screen, setScreen] = useState<{ clip: Clip; previous: Clip | null; chapter: number | null }>({
    clip: POSTER,
    previous: null,
    chapter: null,
  });
  const [player, setPlayer] = useState({ open: false, origin: { x: 0, y: 0 } });
  const closePlayer = useCallback(() => setPlayer((current) => ({ ...current, open: false })), []);

  const pick = (index: number) => {
    if (screen.chapter === index) return;
    setScreen({ clip: CHAPTERS[index], previous: screen.clip, chapter: index });
  };

  const openPlayer = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    // Keyboard "clicks" have no pointer position: open from the element's centre.
    const fromPointer = event.clientX !== 0 || event.clientY !== 0;
    setPlayer({
      open: true,
      origin: fromPointer
        ? { x: event.clientX, y: event.clientY }
        : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
    });
  };

  return (
    <section id="film" className="bg-ink py-20 md:py-28 lg:py-[140px]">
      <Container className="flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <SectionLabel tone="dark">{FILM.label}</SectionLabel>
            <DisplayHeading
              lead={FILM.lead}
              accent={FILM.accent}
              tone="dark"
              className="max-w-[700px] text-h72 leading-[1.04] tracking-[-0.005em]"
            />
          </div>
          <p
            data-anim="wipe"
            data-delay="0.4"
            className="text-xs leading-none font-medium tracking-[0.16em] whitespace-pre text-cream/70 uppercase sm:text-[13px]"
          >
            {FILM.meta}
          </p>
        </div>

        {/* Letterbox (big screen); clicking anywhere on it opens the player */}
        <div
          data-anim="letterbox"
          onClick={openPlayer}
          className="group/screen relative aspect-[16/10] w-full cursor-pointer overflow-hidden sm:aspect-[1280/540]"
        >
          <Screen clip={screen.clip} previous={screen.previous} />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-ink/35 transition-colors duration-700 group-hover/screen:bg-ink/20"
          />

          {/* Keep every frame warm so a slat transition never waits on a download */}
          <div aria-hidden className="pointer-events-none invisible absolute inset-0">
            {[POSTER, ...CHAPTERS].map((clip) => (
              <Image key={clip.src} src={clip.src} alt="" fill sizes={SCREEN_SIZES} className="object-cover" />
            ))}
          </div>

          {CORNERS.map((position) => (
            <Image
              key={position}
              src="/images/home/icons/corner-1.svg"
              alt=""
              aria-hidden
              width={36}
              height={36}
              className={cn("pointer-events-none absolute size-5 sm:size-9", position)}
            />
          ))}

          <p className="pointer-events-none absolute top-8 left-8 flex items-center gap-2 sm:top-[52px] sm:left-[60px]">
            <Image src="/images/home/icons/rec-dot.svg" alt="" aria-hidden width={8} height={8} className="size-2" />
            <span className="text-[10px] leading-none font-medium tracking-[0.2em] text-cream/80 uppercase sm:text-[11px]">
              SKYA · Corporate film
            </span>
          </p>

          <ImageTag className="pointer-events-none absolute top-[42px] right-[56px] hidden sm:inline-flex">
            Poster frame
          </ImageTag>

          {/* Play button with halo */}
          <div className="absolute top-1/2 left-1/2 flex size-[96px] -translate-1/2 items-center justify-center sm:size-[150px]">
            <Image src="/images/home/icons/play-halo.svg" alt="" aria-hidden fill className="pointer-events-none" />
            <button
              type="button"
              aria-label={`Play the SKYA corporate film from ${screen.clip.title}`}
              onClick={(event) => {
                event.stopPropagation();
                openPlayer(event);
              }}
              className="relative flex size-[72px] items-center justify-center rounded-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/screen:scale-110 before:absolute before:inset-0 before:animate-ping-slow before:rounded-full before:border before:border-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:size-28"
            >
              <Image
                src="/images/home/icons/play-navy.svg"
                alt=""
                aria-hidden
                width={26}
                height={26}
                className="size-5 sm:size-[26px]"
              />
            </button>
          </div>

          {/* Now showing */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute bottom-8 left-8 overflow-hidden sm:bottom-11 sm:left-[60px]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={screen.clip.src}
                initial={{ y: "110%" }}
                animate={{ y: "0%", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 } }}
                exit={{ y: "-110%", transition: { duration: 0.5, ease: EASE } }}
                className="flex items-baseline gap-3 whitespace-nowrap"
              >
                <span className="text-[11px] leading-none font-medium tracking-[0.16em] text-cream/80 sm:text-xs">
                  {screen.clip.time} / {FILM.duration}
                </span>
                <span className="font-serif text-base leading-none font-medium text-cream italic sm:text-xl">
                  {screen.clip.title}
                </span>
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Chapter strip */}
        <ol data-anim="louvres" className="grid grid-cols-3 gap-x-2.5 gap-y-5 sm:flex sm:gap-3">
          {CHAPTERS.map((clip, index) => {
            const isActive = screen.chapter === index;
            return (
              <li key={clip.src} data-anim-item className="min-w-0 sm:flex-1">
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Chapter ${index + 1}: ${clip.title}, ${clip.time}`}
                  onClick={() => pick(index)}
                  className="group flex w-full flex-col gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className="relative block h-[72px] w-full overflow-hidden sm:h-[104px]">
                    <Image
                      src={clip.src}
                      alt=""
                      fill
                      sizes="(min-width: 1440px) 247px, (min-width: 640px) 20vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 transition-colors duration-500",
                        isActive ? "bg-ink/0" : "bg-ink/45 group-hover:bg-ink/15",
                      )}
                    />
                    {/* Active frame drawn in gold */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 border-2 border-gold transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]",
                        isActive ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_100%_0)]",
                      )}
                    />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2.5">
                    <span className="text-[11px] leading-none font-medium tracking-[0.14em] text-gold">{clip.time}</span>
                    <span
                      className={cn(
                        "truncate font-serif text-base leading-[1.2] font-medium transition-colors duration-300 sm:text-lg",
                        isActive ? "text-cream" : "text-cream/60 group-hover:text-cream/90",
                      )}
                    >
                      {clip.title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Container>

      <FilmModal
        open={player.open}
        onClose={closePlayer}
        origin={player.origin}
        title={screen.clip.title}
        startAt={toSeconds(screen.clip.time)}
        videoSrc={FILM.videoSrc}
        poster={{ src: screen.clip.src, alt: screen.clip.alt }}
      />
    </section>
  );
}
