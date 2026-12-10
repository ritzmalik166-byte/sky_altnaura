import Link from "next/link";
import { StarMark } from "@/components/icons/StarMark";
import { cn } from "@/lib/cn";

type SkyaLogoProps = {
  className?: string;
  /** Compact version hides the "Thoughtfully built" line and ALTURA word */
  compact?: boolean;
  /** "lg" is the slightly larger lock-up used in the footer */
  size?: "md" | "lg";
};

/** SKYA | ALTURA lock-up, linking back to the home page. */
export function SkyaLogo({
  className,
  compact = false,
  size = "md",
}: SkyaLogoProps) {
  const isLarge = size === "lg";

  return (
    <Link
      href="/"
      title="SKYA ALTURA home"
      aria-label="SKYA ALTURA, back to home"
      className={cn("flex items-center text-cream", className)}
    >
      <StarMark
        className={cn(
          "size-8 shrink-0 text-gold",
          isLarge ? "md:size-10" : "md:size-[34px]",
        )}
      />

      <span className="ml-3.5 flex flex-col">
        <span
          className={cn(
            "text-[18px] font-medium leading-none tracking-[0.2em]",
            isLarge ? "md:text-[23px]" : "md:text-[20px]",
          )}
        >
          SKYA
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-2 whitespace-nowrap text-[8px] font-medium leading-none tracking-[0.18em] text-cream/75",
              isLarge ? "md:text-[10px]" : "md:text-[9px]",
            )}
          >
            THOUGHTFULLY BUILT
          </span>
        )}
      </span>

      {!compact && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "mx-3.5 w-px bg-gold/70",
              isLarge ? "h-10 md:mx-4" : "h-[34px]",
            )}
          />
          <span
            className={cn(
              "font-serif text-[22px] leading-none tracking-[0.24em] text-champagne",
              isLarge ? "md:text-[28px]" : "md:text-[24px]",
            )}
          >
            ALTURA
          </span>
        </>
      )}
    </Link>
  );
}
