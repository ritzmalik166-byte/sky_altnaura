"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import type { PointerEvent } from "react";

type Belief = { numeral: string; title: string; text: string };

const SPRING = { stiffness: 150, damping: 18, mass: 0.6 };
const EASE = "ease-[cubic-bezier(0.76,0,0.24,1)]";

/**
 * One belief card. Hover:
 * - a navy panel rises from the floor of the card and the type turns to cream and gold,
 * - the card leans toward the pointer in 3D with a soft champagne light under the cursor,
 * - the numeral grows, a gold rule is drawn and the SKYA star turns into the corner.
 */
function BeliefCard({ belief }: { belief: Belief }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(50);
  const light = useMotionTemplate`radial-gradient(420px circle at ${lightX}% ${lightY}%, rgba(227,207,166,0.18), transparent 60%)`;

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rotateY.set((x - 0.5) * 10);
    rotateX.set((0.5 - y) * 10);
    lightX.set(x * 100);
    lightY.set(y * 100);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="h-full [perspective:1000px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY }}
        className="group relative isolate flex h-full flex-col gap-4 overflow-hidden rounded-md bg-cream px-7 py-8 shadow-[0_0_0_rgba(14,23,38,0)] transition-shadow duration-700 [transform-style:preserve-3d] hover:shadow-[0_30px_60px_-25px_rgba(14,23,38,0.55)]"
      >
        {/* Navy panel rising from the floor */}
        <span
          aria-hidden
          className={`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-navy transition-transform duration-700 ${EASE} group-hover:scale-y-100`}
        />
        {/* Cursor light */}
        <motion.span
          aria-hidden
          style={{ background: light }}
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {/* Star turning into the corner */}
        <Image
          src="/images/home/icons/star-about.svg"
          alt=""
          aria-hidden
          width={28}
          height={28}
          className={`absolute top-7 right-7 size-7 scale-50 -rotate-90 opacity-0 transition-[scale,rotate,opacity] duration-700 ${EASE} group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100`}
        />

        <p
          aria-hidden
          className={`origin-bottom-left font-serif text-[32px] leading-[1.2] font-medium text-gold italic transition-[scale,translate] duration-700 ${EASE} [transform:translateZ(30px)] group-hover:scale-[1.6]`}
        >
          {belief.numeral}
        </p>

        {/* Gold rule drawn along the top edge on hover */}
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 block h-0.5 origin-left scale-x-0 bg-gold/70 transition-transform delay-100 duration-700 ${EASE} group-hover:scale-x-100`}
        />

        <h3
          className={`font-serif text-[26px] leading-[1.18] font-medium text-heading transition-colors duration-500 [transform:translateZ(20px)] group-hover:text-cream xl:text-[28px]`}
        >
          {belief.title}
        </h3>
        <p className="text-[15px] leading-[1.65] text-body transition-colors duration-500 group-hover:text-cream/75">
          {belief.text}
        </p>
      </motion.div>
    </div>
  );
}

/** 08 About · the four belief cards (swing open on scroll, premium hover). */
export function BeliefCards({ beliefs }: { beliefs: readonly Belief[] }) {
  return (
    <ul data-anim="louvres" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {beliefs.map((belief) => (
        <li key={belief.numeral} data-anim-item>
          <BeliefCard belief={belief} />
        </li>
      ))}
    </ul>
  );
}
