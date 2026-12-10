import Image from "next/image";
import { cn } from "@/lib/cn";

const ARROWS = {
  navy: "/images/home/icons/arrow-navy.svg",
  ink: "/images/home/icons/arrow-ink.svg",
  light: "/images/home/icons/arrow-light.svg",
} as const;

export type ArrowTone = keyof typeof ARROWS;

/** 14px arrow used inside buttons (navy, ink or cream stroke). */
export function ArrowIcon({ tone, className }: { tone: ArrowTone; className?: string }) {
  return (
    <Image
      src={ARROWS[tone]}
      alt=""
      aria-hidden
      width={14}
      height={14}
      className={cn("size-3.5 shrink-0 transition-transform duration-300", className)}
    />
  );
}
