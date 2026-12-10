"use client";

import gsap from "gsap";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const LEAD_WORDS = ["A", "higher"];
const ACCENT = "sense of home.";
const EYEBROW = "A premium residential project by SKYA";
const LEVELS = ["IV", "III", "II", "I", "G"];
/** Distance between level labels on the lift indicator, in px. */
const LEVEL_PITCH = 36;
const SLATS = 5;

/** Building elevation drawn behind the text (viewBox 1440 × 900). */
const FLOORS = 18;
const TOWER = { left: 520, right: 920, top: 150, bottom: 820 };
const FLOOR_H = (TOWER.bottom - TOWER.top) / FLOORS;
const MULLIONS = [600, 680, 760, 840];

/**
 * Natural typing rhythm for "sense of home." (seconds before each character):
 * quick runs inside words, a short pause after each space, slight variation.
 */
const TYPE_GAPS = ACCENT.split("").map((char, index) => {
  const jitter = [0.012, -0.008, 0.02, -0.004, 0.006, -0.012, 0.016][index % 7];
  const afterSpace = ACCENT[index - 1] === " ";
  return (afterSpace ? 0.16 : char === "." ? 0.14 : 0.062) + jitter;
});

/**
 * Welcome gateway shown on every full page load (reload / first visit).
 *
 * Architectural sequence: a ground line is drawn and a residential tower rises
 * floor by floor in fine gold line work, while a lift-style level indicator
 * climbs G → IV. The SKYA star turns once in 3D, "A higher" rises out of a mask,
 * "sense of home." is typed at a natural pace, then the text lifts away and five
 * louvre slats open upwards to reveal the hero. Skippable; reduced-motion users
 * get a short fade.
 */
export function WelcomeGateway() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [done, setDone] = useState(false);
  const lenis = useLenis();

  // Keep the page still while the gateway is up.
  useEffect(() => {
    if (done) {
      lenis?.start();
      document.documentElement.style.removeProperty("overflow");
      return;
    }
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [done, lenis]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    window.scrollTo(0, 0);
    root.style.animation = "none"; // JS is running: drop the CSS fail-safe.

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(root);
    const typed = q("[data-typed]")[0] as HTMLElement;
    const lift = q("[data-lift]")[0] as HTMLElement;
    const levelLabels = q("[data-level]") as HTMLElement[];
    const finish = () => setDone(true);

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        typed.textContent = ACCENT;
        gsap.set(q("[data-word]"), { y: 0, yPercent: 0 });
        gsap.set([q("[data-star]"), q("[data-fade]")], { opacity: 1 });
        gsap.set(q("[data-draw]"), { strokeDashoffset: 0 });
        gsap.set([q("[data-floor]"), q("[data-mullion]")], { strokeDashoffset: 0 });
        timelineRef.current = gsap
          .timeline({ onComplete: finish })
          .to(root, { opacity: 0, duration: 0.6, delay: 1.4 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
      timelineRef.current = tl;

      // 1 · Ground line and tower outline are drawn; floors are laid bottom to top.
      tl.to(q("[data-draw]"), { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.15 }, 0)
        .to(q("[data-floor]"), { strokeDashoffset: 0, duration: 0.55, ease: "power2.out", stagger: 0.06 }, 0.35)
        .to(q("[data-mullion]"), { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: 0.08 }, 0.9);

      // 2 · Meta text fades in; the lift indicator climbs G → IV.
      tl.fromTo(q("[data-fade]"), { opacity: 0 }, { opacity: 1, duration: 0.9, stagger: 0.08 }, 0.2);
      const level = { value: 0 };
      tl.to(
        level,
        {
          value: LEVELS.length - 1,
          duration: 2.8,
          ease: "power1.inOut",
          onUpdate: () => {
            gsap.set(lift, { y: -LEVEL_PITCH * level.value });
            const current = Math.round(level.value);
            levelLabels.forEach((label, index) => {
              label.style.color = LEVELS.length - 1 - index === current ? "var(--color-champagne)" : "";
            });
          },
        },
        0.5,
      );

      // 3 · Brand star turns once in 3D, like a compass settling.
      tl.fromTo(
        q("[data-star]"),
        { opacity: 0, rotateY: -180, scale: 0.85 },
        { opacity: 1, rotateY: 0, scale: 1, duration: 1.6 },
        0.45,
      );

      // 4 · "A higher" rises out of its mask, word by word, with a slight 3D tilt.
      tl.fromTo(
        q("[data-word]"),
        { y: 0, yPercent: 110, rotateX: -35 },
        { y: 0, yPercent: 0, rotateX: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 },
        1.0,
      );

      // 5 · "sense of home." is typed with a natural rhythm.
      let at = 1.75;
      tl.set(q("[data-caret]"), { opacity: 1 }, at - 0.1);
      ACCENT.split("").forEach((_, index) => {
        at += TYPE_GAPS[index];
        tl.call(
          () => {
            typed.textContent = ACCENT.slice(0, index + 1);
          },
          undefined,
          at,
        );
      });
      tl.to(q("[data-caret]"), { opacity: 0, duration: 0.4, ease: "power1.inOut" }, at + 0.45);

      // 6 · Exit: text lifts out of its masks, the drawing fades, louvres open upward.
      tl.addLabel("exit", at + 0.9)
        .to(q("[data-line]"), { yPercent: -115, duration: 0.8, ease: "power3.in", stagger: 0.08 }, "exit")
        .to(q("[data-star]"), { rotateY: 180, opacity: 0, duration: 0.8, ease: "power3.in" }, "exit")
        .to([q("[data-fade]"), q("[data-building]")], { opacity: 0, duration: 0.6, ease: "power2.in" }, "exit")
        .to(
          q("[data-slat]"),
          { yPercent: -100, duration: 1.1, ease: "power4.inOut", stagger: { each: 0.07, from: "start" } },
          "exit+=0.45",
        );
    }, root);

    // Gentle 3D parallax: the text plane leans toward the pointer.
    const stage = q("[data-tilt]")[0] as HTMLElement;
    const rotateX = gsap.quickTo(stage, "rotateX", { duration: 1, ease: "power3.out" });
    const rotateY = gsap.quickTo(stage, "rotateY", { duration: 1, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      rotateY((event.clientX / window.innerWidth - 0.5) * 8);
      rotateX((event.clientY / window.innerHeight - 0.5) * -6);
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  const skip = () => {
    const tl = timelineRef.current;
    if (!tl) return setDone(true);
    if (tl.labels.exit !== undefined && tl.time() < tl.labels.exit) tl.seek("exit");
    tl.timeScale(1.5).play();
  };

  if (done) return null;

  const outline = `M${TOWER.left} ${TOWER.bottom} V${TOWER.top} H${TOWER.right} V${TOWER.bottom}`;
  const crown = `M${TOWER.left - 30} ${TOWER.top} H${TOWER.right + 30} M${TOWER.left + 60} ${TOWER.top} V${TOWER.top - 40} H${TOWER.right - 60} V${TOWER.top}`;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] overflow-hidden animate-[gateway-failsafe_0.6s_ease_7s_forwards]">
      {/* Louvre slats: the backdrop that opens upward */}
      <div aria-hidden className="absolute inset-0 flex">
        {Array.from({ length: SLATS }, (_, index) => (
          <div
            key={index}
            data-slat
            className="relative h-full flex-1 bg-navy shadow-[1px_0_0_#0e1726] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gold/50"
          />
        ))}
      </div>

      {/* Architectural line drawing: a residential tower rising floor by floor */}
      <svg
        aria-hidden
        data-building
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
      >
        <g stroke="#c6a46a" strokeWidth="1">
          <path data-draw d="M0 820 H1440" pathLength={1} strokeDasharray="1" strokeDashoffset="1" opacity="0.35" />
          <path data-draw d={outline} pathLength={1} strokeDasharray="1" strokeDashoffset="1" opacity="0.32" />
          <path data-draw d={crown} pathLength={1} strokeDasharray="1" strokeDashoffset="1" opacity="0.26" />
          {Array.from({ length: FLOORS - 1 }, (_, index) => {
            const y = TOWER.bottom - FLOOR_H * (index + 1);
            return (
              <path
                key={y}
                data-floor
                d={`M${TOWER.left} ${y} H${TOWER.right}`}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                opacity="0.16"
              />
            );
          })}
          {MULLIONS.map((x) => (
            <path
              key={x}
              data-mullion
              d={`M${x} ${TOWER.bottom} V${TOWER.top}`}
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
              opacity="0.1"
            />
          ))}
        </g>
      </svg>

      {/* Inset champagne frame, as on the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-gold/30 sm:inset-6" />

      {/* Text stage */}
      <div className="absolute inset-0 flex items-center justify-center px-6 [perspective:1600px]">
        <div data-tilt className="[transform-style:preserve-3d]">
          <div aria-hidden className="flex flex-col items-center text-center">
            <div data-star className="mb-8 opacity-0 sm:mb-10">
              <Image src="/images/home/icons/star-about.svg" alt="" width={64} height={64} preload className="size-11 sm:size-14" />
            </div>

            <div className="mb-6 overflow-hidden sm:mb-8">
              <p data-line className="text-[10px] leading-[1.4] font-medium tracking-[0.28em] text-champagne/90 uppercase sm:text-xs">
                <span data-fade className="inline-block opacity-0">
                  {EYEBROW}
                </span>
              </p>
            </div>

            <div className="overflow-hidden pb-[0.06em] [perspective:800px]">
              <p
                data-line
                className="flex gap-[0.24em] font-serif text-[clamp(2.75rem,10.4167vw,9.375rem)] leading-[0.95] font-medium tracking-[-0.02em] text-cream"
              >
                {LEAD_WORDS.map((word) => (
                  <span
                    key={word}
                    data-word
                    className="inline-block origin-bottom"
                    style={{ transform: "translateY(110%)" }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            <div className="overflow-hidden pb-[0.12em]">
              <p
                data-line
                className="min-h-[0.95em] font-serif text-[clamp(2.75rem,10.4167vw,9.375rem)] leading-[0.95] font-medium tracking-[-0.02em] whitespace-nowrap text-champagne italic"
              >
                <span data-typed />
                <span
                  data-caret
                  className="ml-[0.06em] inline-block h-[0.72em] w-px translate-y-[0.06em] bg-gold opacity-0 sm:w-[2px]"
                />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lift-style level indicator (G → IV) */}
      <div
        aria-hidden
        data-fade
        className="pointer-events-none absolute top-1/2 right-10 hidden -translate-y-1/2 items-center gap-4 opacity-0 md:flex xl:right-16"
      >
        <ol className="flex flex-col gap-[22px] text-right font-serif text-sm leading-none font-medium text-cream/35 italic">
          {LEVELS.map((level) => (
            <li key={level} data-level className="h-3.5 transition-colors duration-300">
              {level}
            </li>
          ))}
        </ol>
        <div className="relative w-px bg-cream/15" style={{ height: LEVEL_PITCH * (LEVELS.length - 1) }}>
          <span data-lift className="absolute bottom-0 left-0 block h-0 w-px">
            <span className="absolute top-0 left-1/2 block size-[7px] -translate-1/2 rounded-full bg-gold" />
          </span>
        </div>
      </div>

      {/* Meta line */}
      <div className="pointer-events-none absolute inset-x-7 bottom-8 flex items-end justify-between text-[10px] leading-none font-medium tracking-[0.2em] text-cream/55 uppercase sm:inset-x-12 sm:bottom-12 sm:text-[11px]">
        <p data-fade className="opacity-0">
          SKYA ALTURA · Thoughtfully Built
        </p>
        <p data-fade className="hidden opacity-0 sm:block">
          RERA No. [Pending approval]
        </p>
      </div>

      <button
        type="button"
        onClick={skip}
        className="absolute top-8 right-7 z-10 text-[10px] leading-none font-medium tracking-[0.24em] text-cream/55 uppercase transition-colors hover:text-champagne sm:top-12 sm:right-12 sm:text-[11px]"
      >
        Skip intro
      </button>
    </div>
  );
}
