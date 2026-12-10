import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { PiArrowRight } from "react-icons/pi";
import { cn } from "@/lib/cn";

type Variant =
  | "gold"
  | "navy"
  | "cream"
  | "outlineLight"
  | "outlineDark"
  | "outlineGold";

const VARIANTS: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-champagne",
  navy: "bg-navy text-cream hover:bg-midnight",
  cream: "bg-cream text-navy hover:bg-white",
  outlineLight:
    "border border-stone/90 text-navy hover:border-navy hover:bg-navy hover:text-cream",
  outlineDark:
    "border border-white/25 text-cream hover:border-cream hover:bg-cream hover:text-navy",
  outlineGold:
    "border border-gold/80 text-cream hover:bg-gold hover:text-navy",
};

const BASE =
  "inline-flex h-12 items-center justify-center gap-3 rounded-full px-6 text-[12px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:h-14 md:px-[26px] md:text-[14px]";

type CommonProps = {
  variant?: Variant;
  /** Shows the trailing arrow used on most CTAs */
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

type PillLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children">;

type PillButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

function Content({ children, withArrow }: CommonProps) {
  return (
    <>
      {children}
      {withArrow && <PiArrowRight aria-hidden="true" className="size-4" />}
    </>
  );
}

/** Rounded pill call-to-action rendered as a Next.js link. */
export function PillLink({
  variant = "navy",
  withArrow,
  children,
  className,
  ...props
}: PillLinkProps) {
  return (
    <Link className={cn(BASE, VARIANTS[variant], className)} {...props}>
      <Content withArrow={withArrow}>{children}</Content>
    </Link>
  );
}

/** Same pill styling for actions that are not navigation. */
export function PillButton({
  variant = "navy",
  withArrow,
  children,
  className,
  type = "button",
  ...props
}: PillButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE, VARIANTS[variant], className)}
      {...props}
    >
      <Content withArrow={withArrow}>{children}</Content>
    </button>
  );
}
