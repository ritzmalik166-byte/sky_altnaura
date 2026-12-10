import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowIcon, type ArrowTone } from "./ArrowIcon";

/**
 * Per variant: resting look, the colour of the rising fill, the text colour on
 * top of it, and the arrow stroke before / after hover.
 */
const VARIANTS = {
  gold: { base: "bg-gold text-navy", fill: "bg-navy", hover: "hover:text-cream", arrow: ["navy", "light"] },
  cream: { base: "bg-cream text-navy", fill: "bg-gold", hover: "hover:text-navy", arrow: ["navy", "navy"] },
  navy: { base: "bg-navy text-cream", fill: "bg-gold", hover: "hover:text-navy", arrow: ["light", "navy"] },
  "outline-ink": {
    base: "border border-heading/30 text-heading hover:border-navy",
    fill: "bg-navy",
    hover: "hover:text-cream",
    arrow: ["ink", "light"],
  },
  "outline-cream": {
    base: "border border-cream/35 text-cream hover:border-cream",
    fill: "bg-cream",
    hover: "hover:text-navy",
    arrow: ["light", "navy"],
  },
  "outline-gold": { base: "border border-gold text-cream", fill: "bg-gold", hover: "hover:text-navy", arrow: ["light", "navy"] },
} as const satisfies Record<string, { base: string; fill: string; hover: string; arrow: readonly [ArrowTone, ArrowTone] }>;

const SIZES = {
  sm: "h-12 px-6 text-xs", // 48px (navbar)
  md: "h-14 px-6 text-[12px] sm:px-[30px] sm:text-[13px]", // 56px
  lg: "h-[58px] px-7 text-[12px] sm:px-8 sm:text-[13px]", // 58px (hero)
  xl: "h-[60px] px-7 text-[12px] sm:px-[30px] sm:text-[13px]", // 60px (enquiry form)
} as const;

/** One easing for every part of the hover, so fill, letters and arrow move as one. */
const EASE = "duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]";

type ButtonProps = {
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  arrow?: boolean;
  className?: string;
  title?: string;
} & (
  | { href: string; type?: never; onClick?: () => void }
  | { href?: never; type?: "button" | "submit"; onClick?: () => void }
);

/**
 * Label whose letters roll up one after another on hover (a soft wave from left
 * to right). Each letter carries its own copy as a text-shadow one line below,
 * so the roll needs no duplicate markup; screen readers get the plain text.
 */
export function RollingLabel({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden py-[0.1em]", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="block whitespace-pre">
        {Array.from(text).map((char, index) => (
          <span
            key={index}
            style={{ transitionDelay: `${index * 18}ms` } as CSSProperties}
            className={`inline-block [text-shadow:0_1.6em_currentColor] transition-[translate] ${EASE} group-hover:-translate-y-[1.6em] group-focus-visible:-translate-y-[1.6em]`}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Pill button used everywhere on the site (navbar included). Renders a link when
 * `href` is given.
 * Hover: an arched wash rises from below and fills the pill, the label's letters
 * roll up in a wave, and the arrow slides out and back in on the new colour.
 */
export function Button({
  children,
  variant = "navy",
  size = "md",
  arrow = false,
  className,
  title,
  onClick,
  ...rest
}: ButtonProps) {
  const style = VARIANTS[variant];

  const classes = cn(
    "group relative isolate inline-flex shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full leading-none font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-[color,border-color] duration-500",
    style.base,
    style.hover,
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
    SIZES[size],
    className,
  );

  const content = (
    <>
      {/* Arched fill: an ellipse twice the pill's height rising from below */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-full left-[-20%] -z-10 h-[220%] w-[140%] rounded-[50%] transition-[translate]",
          EASE,
          "group-hover:-translate-y-[72.7%] group-focus-visible:-translate-y-[72.7%]",
          style.fill,
        )}
      />
      {typeof children === "string" ? <RollingLabel text={children} /> : children}
      {arrow && (
        <span aria-hidden className="relative block size-3.5 shrink-0 overflow-hidden">
          <ArrowIcon
            tone={style.arrow[0]}
            className={`absolute inset-0 transition-[translate] ${EASE} group-hover:translate-x-[160%] group-focus-visible:translate-x-[160%]`}
          />
          <ArrowIcon
            tone={style.arrow[1]}
            className={`absolute inset-0 -translate-x-[160%] transition-[translate] delay-75 ${EASE} group-hover:translate-x-0 group-focus-visible:translate-x-0`}
          />
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href) {
    return (
      <Link
        href={rest.href}
        title={title ?? (typeof children === "string" ? children : undefined)}
        onClick={onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type={rest.type ?? "button"} onClick={onClick} title={title} className={classes}>
      {content}
    </button>
  );
}
