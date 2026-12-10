import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Upright first part of the heading */
  title: ReactNode;
  /** Italic accent part shown on its own line */
  accent: ReactNode;
  tone?: "light" | "dark";
  size?: "md" | "lg";
  /**
   * Font size in px from the xl breakpoint (the 1440 design).
   * Sections in the design use slightly different sizes.
   */
  xlSize?: number;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

const SIZES = {
  md: "text-[40px] md:text-[54px] lg:text-[60px] xl:text-(length:--heading-xl) leading-none",
  lg: "text-[56px] md:text-[76px] lg:text-[84px] xl:text-(length:--heading-xl) leading-[0.9]",
};

const DEFAULT_XL_SIZE = { md: 72, lg: 104 };

/**
 * Two-line serif heading used across the page:
 * an upright line followed by an italic line in an accent colour.
 */
export function SectionHeading({
  title,
  accent,
  tone = "light",
  size = "md",
  xlSize = DEFAULT_XL_SIZE[size],
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <Tag
      id={id}
      style={{ "--heading-xl": `${xlSize}px` } as CSSProperties}
      className={cn(
        "font-serif font-normal tracking-[-0.01em]",
        SIZES[size],
        isLight ? "text-heading" : "text-cream",
        className,
      )}
    >
      {title}
      <em
        className={cn(
          "block font-normal italic",
          isLight ? "text-bronze" : "text-champagne",
        )}
      >
        {accent}
      </em>
    </Tag>
  );
}
