"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { MARQUEE_ITEMS } from "../data/home-content";

/** Base drift in % of one group per second. */
const BASE_SPEED = 2.2;

/** One run of phrases, each followed by a star. Rendered twice for a seamless loop; the section label carries the text for screen readers. */
function MarqueeGroup() {
  return (
    <div aria-hidden className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9">
      {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
        <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-7 sm:gap-9">
          <span className="font-serif text-2xl leading-none font-medium whitespace-nowrap text-cream/90 italic sm:text-[32px]">
            {item}
          </span>
          <Image src="/images/home/icons/star-marquee.svg" alt="" aria-hidden width={16} height={16} className="size-4" />
        </span>
      ))}
    </div>
  );
}

/**
 * 02 Tagline band. A slow marquee that answers the scroll (Framer Motion):
 * scrolling speeds it up and turns its direction, the italic type leans with the
 * velocity, and hovering slows it to a crawl.
 */
export function MarqueeBand() {
  const reduce = useReducedMotion();
  const offset = useMotionValue(0);
  const direction = useRef(-1);
  const hover = useRef(false);

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2500, 0, 2500], [6, 0, 6], { clamp: false });
  const skew = useTransform(velocity, [-2500, 2500], [8, -8]);
  const x = useTransform(offset, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const v = velocity.get();
    if (v < -5) direction.current = 1;
    else if (v > 5) direction.current = -1;
    const speed = (hover.current ? 0.25 : 1) * (BASE_SPEED + Math.min(boost.get(), 14));
    let next = offset.get() + direction.current * speed * (delta / 1000);
    // One group is 50% of the track: wrap within (-50%, 0%].
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    offset.set(next);
  });

  return (
    <section
      aria-label="A higher sense of home. Thoughtfully Built. The thought behind better living."
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
      className="flex h-[72px] items-center overflow-hidden bg-midnight sm:h-[88px]"
    >
      <motion.div style={{ x, skewX: reduce ? 0 : skew }} className="flex w-max will-change-transform">
        <MarqueeGroup />
        <MarqueeGroup />
      </motion.div>
    </section>
  );
}
