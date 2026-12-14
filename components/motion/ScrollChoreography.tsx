"use client";

import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

/**
 * Page-wide scroll choreography (GSAP + ScrollTrigger + SplitText, kept in sync with Lenis).
 *
 * Sections stay server components: they only mark elements with `data-anim="<preset>"`
 * and this component wires every preset once, after the page has mounted.
 *
 * Several presets can share an element: data-anim="blind depth".
 *
 * Presets (architectural vocabulary rather than plain fades / slides / zooms):
 * - heading    display lines rise out of a mask on a slight tilt, sharpening from a blur
 * - lines      body copy: lines rise out of their mask
 * - ink        large quotes: words are "inked in" as the reader scrolls (scrubbed)
 * - label      section label: the gold rule is drawn, the text wipes in while its tracking settles
 * - doors      image opens like lift doors from the centre; the photo settles inside
 * - blind      image is revealed like a roller blind (data-from = bottom | top | left | right)
 * - frame      gold outline is drafted in from one corner
 * - wipe       clip wipe from the left (leader lines, map labels…)
 * - draw       rule drawn with scaleX (data-origin = left | right | center)
 * - iris       circular reveal from a point (data-at = "x% y%")
 * - depth      parallax layer, scrubbed (data-speed = -20…20, % of own height)
 * - louvres    children [data-anim-item] swing open like louvre blades, staggered
 * - blinds     children [data-anim-item] roll up one after another
 * - ledger     children [data-anim-item] are drafted as a top hairline, then drop open like drawers ([data-ledger-num] rises)
 * - letterbox  cinema reveal: a thin slit opens to the full frame while scrolling (scrubbed)
 * - giant      footer wordmark: letters rise out of a gold baseline like a skyline (scrubbed)
 * - unfold     a two-panel card opens like a folded drawing sheet; children [data-unfold="start|end"] (scrubbed)
 * - spin       slow rotation tied to the scroll (data-turn = degrees)
 * Hero: [data-hero] runs its own intro on load (no scroll effects).
 */
export function ScrollChoreography() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        const conditions = context.conditions as { motion: boolean; reduce: boolean };
        releaseHeroIntro();
        if (conditions.reduce) return;

        const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
        const once = (trigger: Element, start = "top 84%") => ({ trigger, start, once: true });

        const cleanupHero = hero();

        // Display headings ---------------------------------------------------
        all('[data-anim~="heading"]').forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              padMasks(self.masks);
              return gsap.from(self.lines, {
                yPercent: 120,
                rotate: 3.5,
                filter: "blur(6px)",
                transformOrigin: "0% 100%",
                duration: 1.5,
                ease: "expo.out",
                stagger: 0.12,
                scrollTrigger: once(el, "top 86%"),
              });
            },
          });
        });

        // Body copy ------------------------------------------------------------
        all('[data-anim~="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              padMasks(self.masks);
              return gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.07,
                delay: Number(el.dataset.delay ?? 0),
                scrollTrigger: once(el, "top 90%"),
              });
            },
          });
        });

        // Quotes inked in word by word with the scroll ---------------------------
        all('[data-anim~="ink"]').forEach((el) => {
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.14 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.1,
                  scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: 0.6 },
                },
              ),
          });
        });

        // Section labels -------------------------------------------------------
        all('[data-anim~="label"]').forEach((el) => {
          const [rule, text] = Array.from(el.children) as HTMLElement[];
          gsap
            .timeline({ scrollTrigger: once(el, "top 90%") })
            .from(rule, { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "power3.inOut" })
            .from(
              text,
              { clipPath: "inset(0% 100% 0% 0%)", letterSpacing: "0.6em", duration: 1.3, ease: "power3.out" },
              0.35,
            );
        });

        // Image reveals ----------------------------------------------------------
        all('[data-anim~="doors"]').forEach((el) => {
          gsap
            .timeline({ scrollTrigger: once(el, "top 82%") })
            .fromTo(
              el,
              { clipPath: "inset(0% 50% 0% 50%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" },
            )
            .from(el.querySelectorAll("img"), { scale: 1.3, duration: 2.2, ease: "expo.out" }, 0.25);
        });

        const BLIND_FROM: Record<string, string> = {
          bottom: "inset(100% 0% 0% 0%)",
          top: "inset(0% 0% 100% 0%)",
          left: "inset(0% 100% 0% 0%)",
          right: "inset(0% 0% 0% 100%)",
        };
        all('[data-anim~="blind"]').forEach((el) => {
          const reveal = gsap
            .timeline({ delay: Number(el.dataset.delay ?? 0), scrollTrigger: once(el, "top 85%") })
            .fromTo(
              el,
              { clipPath: BLIND_FROM[el.dataset.from ?? "bottom"] },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" },
            );
          const photos = el.querySelectorAll("img");
          if (photos.length) reveal.from(photos, { scale: 1.25, duration: 2, ease: "expo.out" }, 0.2);
        });

        all('[data-anim~="frame"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.8,
              ease: "power3.inOut",
              delay: Number(el.dataset.delay ?? 0.2),
              scrollTrigger: once(el, "top 85%"),
            },
          );
        });

        all('[data-anim~="wipe"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: Number(el.dataset.duration ?? 1.4),
              ease: "power3.inOut",
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: once(el, "top 88%"),
            },
          );
        });

        all('[data-anim~="unfold"]').forEach((el) => {
          const start = el.querySelector<HTMLElement>('[data-unfold="start"]');
          const end = el.querySelector<HTMLElement>('[data-unfold="end"]');
          const side = window.matchMedia("(min-width: 1024px)").matches;
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: 1.1 },
          });
          tl.fromTo(
            el,
            { clipPath: "inset(12% 30% 12% 30% round 6px)", y: 80 },
            { clipPath: "inset(0% 0% 0% 0% round 6px)", y: 0, ease: "power2.out" },
            0,
          );
          if (start) {
            tl.fromTo(
              start,
              side
                ? { rotateY: 38, transformOrigin: "100% 50%", transformPerspective: 1600 }
                : { rotateX: -30, transformOrigin: "50% 100%", transformPerspective: 1400 },
              side ? { rotateY: 0, ease: "power2.out" } : { rotateX: 0, ease: "power2.out" },
              0,
            );
          }
          if (end) {
            tl.fromTo(
              end,
              side
                ? { rotateY: -38, transformOrigin: "0% 50%", transformPerspective: 1600 }
                : { rotateX: 30, transformOrigin: "50% 0%", transformPerspective: 1400 },
              side ? { rotateY: 0, ease: "power2.out" } : { rotateX: 0, ease: "power2.out" },
              0,
            );
          }
        });

        all('[data-anim~="draw"]').forEach((el) => {
          const origin = { left: "0% 50%", right: "100% 50%", center: "50% 50%" }[el.dataset.origin ?? "left"];
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: origin,
            duration: 1.4,
            ease: "power3.inOut",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: once(el, "top 92%"),
          });
        });

        all('[data-anim~="iris"]').forEach((el) => {
          const at = el.dataset.at ?? "50% 50%";
          gsap.fromTo(
            el,
            { clipPath: `circle(0% at ${at})` },
            {
              clipPath: `circle(150% at ${at})`,
              duration: 2.2,
              ease: "power3.inOut",
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: once(el, "top 85%"),
            },
          );
        });

        // Parallax layers ----------------------------------------------------------
        all('[data-anim~="depth"]').forEach((el) => {
          const speed = Number(el.dataset.speed ?? 10);
          gsap.fromTo(
            el,
            { yPercent: -speed / 2 },
            {
              yPercent: speed / 2,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        all('[data-anim~="spin"]').forEach((el) => {
          gsap.to(el, {
            rotate: Number(el.dataset.turn ?? 180),
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        });

        // Groups ---------------------------------------------------------------------
        all('[data-anim~="louvres"]').forEach((group) => {
          gsap.from(group.querySelectorAll("[data-anim-item]"), {
            rotateX: -85,
            transformPerspective: 1200,
            transformOrigin: "50% 0%",
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.1,
            clearProps: "transform",
            scrollTrigger: once(group, "top 88%"),
          });
        });

        // Ledger: each entry is drafted as a hairline along its top edge, then drops
        // open from it like a drawer; its numeral rises in as the drawer lands.
        all('[data-anim~="ledger"]').forEach((group) => {
          const items = gsap.utils.toArray<HTMLElement>(group.querySelectorAll("[data-anim-item]"));
          if (!items.length) return;
          const line = (el: HTMLElement, open: boolean) => {
            const below = Math.max(el.offsetHeight - 1, 0);
            return `inset(0px ${open ? 0 : el.offsetWidth}px ${below}px 0px)`;
          };
          const tl = gsap.timeline({ scrollTrigger: once(group, "top 85%") });
          items.forEach((item, i) => {
            const at = i * 0.12;
            const num = item.querySelector("[data-ledger-num]");
            tl.fromTo(
              item,
              { clipPath: () => line(item, false) },
              { clipPath: () => line(item, true), duration: 0.7, ease: "power3.inOut" },
              at,
            )
              .to(item, { clipPath: "inset(0px 0px 0px 0px)", duration: 1, ease: "expo.inOut", clearProps: "clipPath" }, at + 0.55)
              .fromTo(item.querySelector("h3") ?? item, { y: 18 }, { y: 0, duration: 1.2, ease: "expo.out", clearProps: "transform" }, at + 0.7);
            if (num) tl.from(num, { yPercent: 110, duration: 0.9, ease: "expo.out" }, at + 0.95);
          });
        });

        all('[data-anim~="blinds"]').forEach((group) => {
          gsap.fromTo(
            group.querySelectorAll("[data-anim-item]"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: "power4.inOut",
              stagger: 0.12,
              clearProps: "clipPath",
              scrollTrigger: once(group, "top 85%"),
            },
          );
        });

        // Cinema ---------------------------------------------------------------------
        all('[data-anim~="letterbox"]').forEach((el) => {
          const media = el.querySelector("[data-letterbox-media]") ?? el.querySelector("img");
          const tl = gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 95%", end: "center 55%", scrub: 1 } })
            .fromTo(
              el,
              { clipPath: "inset(34% 9% 34% 9%)" },
              { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out" },
            )
            .fromTo(media, { scale: 1.35 }, { scale: 1, ease: "power2.out" }, 0);
          // Fully open: drop the clip so shared-element morphs can fly in and out of the frame.
          tl.eventCallback("onUpdate", () => {
            if (tl.progress() === 1) el.style.clipPath = "none";
          });
        });

        // Footer wordmark --------------------------------------------------------------
        all('[data-anim~="giant"]').forEach((el) => {
          const letters = el.querySelectorAll("[data-giant-letter]");
          const line = el.querySelector("[data-giant-line]");
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top bottom", end: "clamp(bottom bottom)", scrub: 1.2 },
          });
          if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 0);
          // Skyline: letters rise out of the baseline from the centre outward, each
          // stretched tall at first and settling to its true proportion.
          tl.fromTo(
            letters,
            { yPercent: 105, scaleY: 1.6, transformOrigin: "50% 100%" },
            { yPercent: 0, scaleY: 1, duration: 0.6, ease: "power3.out", stagger: { each: 0.07, from: "center" } },
            0.15,
          );
          if (line) tl.to(line, { opacity: 0.35, duration: 0.3 }, 0.6);
        });

        return () => cleanupHero?.();
      },
    );

    // Panels, accordions and images change the page height: keep trigger positions true.
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    });
    observer.observe(document.body);
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return null;
}

/**
 * Line masks are as tall as the line box, which on tight display leading crops
 * descenders (g, y, p), ascenders and italic overhangs. Grow each mask with padding
 * and cancel it with a negative margin, so the layout stays exactly the same.
 */
function padMasks(masks: readonly Element[]) {
  masks.forEach((mask) => {
    const style = (mask as HTMLElement).style;
    style.padding = "0.12em 0.1em 0.22em";
    style.margin = "-0.12em -0.1em -0.22em";
  });
}

/** The hero copy is hidden by CSS until JS takes over (see globals.css); hand it to GSAP. */
function releaseHeroIntro() {
  document.querySelectorAll("[data-hero-intro]").forEach((el) => el.removeAttribute("data-hero-intro"));
}

/**
 * Hero.
 * Load: a gold horizon is drawn across the dark screen and the photo opens out of
 * it in vertical facade panes, from the centre outward, each settling from a deep
 * zoom; the seams glow briefly then dissolve. The headline flips up letter by
 * letter in 3D, then the frame, eyebrow, actions and footer line arrive.
 * Pointer: photo and headline drift against each other for depth (fine pointers).
 */
function hero(): (() => void) | undefined {
  const section = document.querySelector<HTMLElement>("[data-hero]");
  if (!section) return;
  const pick = (name: string) => section.querySelector<HTMLElement>(`[data-hero-part="${name}"]`);
  const media = pick("media");
  const panes = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-hero-pane]"));
  const paneImages = panes.map((pane) => pane.querySelector("img"));
  const seams = section.querySelectorAll("[data-hero-seam]");
  const horizon = pick("horizon");
  const frame = pick("frame");
  const eyebrow = pick("eyebrow");
  const title = pick("title");
  const actions = pick("actions");
  const meta = pick("meta");
  const closed = (pane: HTMLElement) => `inset(50% ${pane.dataset.r}% 50% ${pane.dataset.l}%)`;
  const open = (pane: HTMLElement) => `inset(0% ${pane.dataset.r}% 0% ${pane.dataset.l}%)`;
  const fromCentre = { each: 0.085, from: "center" } as const;

  const split = title ? SplitText.create(title, { type: "lines,chars", mask: "lines" }) : null;
  if (split) padMasks(split.masks);

  // ---- Load ------------------------------------------------------------------------
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  if (horizon) {
    intro
      .to(horizon, { scaleX: 1, duration: 1, ease: "expo.inOut" }, 0)
      .to(horizon, { opacity: 0, duration: 0.6, ease: "power2.out" }, 1.25);
  }
  if (panes.length) {
    intro
      .fromTo(
        panes,
        { clipPath: (_: number, pane: HTMLElement) => closed(pane) },
        { clipPath: (_: number, pane: HTMLElement) => open(pane), duration: 1.6, ease: "expo.inOut", stagger: fromCentre },
        0.6,
      )
      .fromTo(paneImages, { scale: 1.45 }, { scale: 1, duration: 2.8, ease: "power3.out", stagger: fromCentre }, 0.6)
      .fromTo(seams, { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: "expo.inOut", stagger: fromCentre }, 0.65)
      .to(seams, { opacity: 0, duration: 1.2, ease: "power2.out" }, 2.4);
  }
  if (split) {
    intro.from(
      split.chars,
      {
        yPercent: 60,
        rotateX: -100,
        z: -120,
        transformOrigin: "50% 100%",
        transformPerspective: 700,
        duration: 1.6,
        stagger: 0.032,
      },
      1.45,
    );
  }
  if (frame) {
    // Trace the frame clockwise from the top-left corner: along the top to the right,
    // down the right side, back along the bottom, up the left side to close.
    // One eased progress runs over the whole perimeter (each edge gets a share equal
    // to its length), so the line keeps a steady pace through every corner on any
    // screen shape: wide desktop or tall phone.
    const edge = (side: string) => frame.querySelector<HTMLElement>(`[data-frame-edge="${side}"]`);
    const sides = [
      { el: edge("top"), prop: "scaleX" as const },
      { el: edge("right"), prop: "scaleY" as const },
      { el: edge("bottom"), prop: "scaleX" as const },
      { el: edge("left"), prop: "scaleY" as const },
    ].filter((side): side is { el: HTMLElement; prop: "scaleX" | "scaleY" } => side.el !== null);
    gsap.set(sides.map((side) => side.el), { scaleX: (i: number) => (i % 2 ? 1 : 0), scaleY: (i: number) => (i % 2 ? 0 : 1) });

    const trace = { progress: 0 };
    let shares: number[] = [];
    intro.to(
      trace,
      {
        progress: 1,
        duration: 2.8,
        ease: "power2.inOut",
        onStart: () => {
          const { width, height } = frame.getBoundingClientRect();
          const lengths = [width, height, width, height];
          const perimeter = lengths.reduce((sum, length) => sum + length, 0) || 1;
          shares = lengths.map((length) => length / perimeter);
        },
        onUpdate: () => {
          let from = 0;
          sides.forEach((side, i) => {
            const share = shares[i] ?? 0.25;
            const local = share ? gsap.utils.clamp(0, 1, (trace.progress - from) / share) : 1;
            gsap.set(side.el, { [side.prop]: local });
            from += share;
          });
        },
      },
      1.2,
    );
  }
  if (eyebrow) {
    intro.fromTo(
      eyebrow,
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" },
      1.4,
    );
  }
  if (actions) {
    intro.fromTo(
      actions.children,
      { clipPath: "inset(0% 0% 100% 0%)", y: 24 },
      { clipPath: "inset(-20% -20% -20% -20%)", y: 0, duration: 1.3, stagger: 0.12, clearProps: "clipPath" },
      2.1,
    );
  }
  if (meta) {
    intro.fromTo(
      meta,
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power3.inOut" },
      2.2,
    );
  }

  // ---- Pointer depth ---------------------------------------------------------------
  let removePointer = () => {};
  if (media && title && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const mediaX = gsap.quickTo(media, "x", { duration: 1.4, ease: "power3.out" });
    const mediaY = gsap.quickTo(media, "y", { duration: 1.4, ease: "power3.out" });
    const titleX = gsap.quickTo(title, "x", { duration: 1.2, ease: "power3.out" });
    const titleY = gsap.quickTo(title, "y", { duration: 1.2, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      const dx = event.clientX / window.innerWidth - 0.5;
      const dy = event.clientY / window.innerHeight - 0.5;
      mediaX(dx * -22);
      mediaY(dy * -14);
      titleX(dx * 12);
      titleY(dy * 8);
    };
    section.addEventListener("pointermove", onMove);
    removePointer = () => section.removeEventListener("pointermove", onMove);
  }

  return () => removePointer();
}
