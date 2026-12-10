import { Fragment } from "react";
import { Sparkle } from "@/components/icons/StarMark";
import { MARQUEE_ITEMS } from "../data/home-content";

/** Endless scrolling strip of brand phrases below the hero. */
export function MarqueeBand() {
  // The list is rendered twice so the -50% animation loops seamlessly.
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden bg-midnight py-5 md:py-[26px]">
      <p className="sr-only">{MARQUEE_ITEMS.join(", ")}</p>
      <div aria-hidden="true" className="flex w-max animate-marquee items-center">
        {loop.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span className="whitespace-nowrap font-serif text-[24px] italic leading-[1.15] text-cream md:text-[32px]">
              {item}
            </span>
            <Sparkle className="mx-9 size-4 shrink-0 text-gold" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
