import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoLockupProps = {
  /** "header" = 34px mark / 21px wordmark, "footer" = 36px mark / 24px wordmark. */
  variant?: "header" | "footer";
  className?: string;
};

/** SKYA star mark + "SKYA / Thoughtfully Built" wordmark + divider + "ALTURA". */
export function LogoLockup({ variant = "header", className }: LogoLockupProps) {
  const isFooter = variant === "footer";

  return (
    <span className={cn("flex items-center", isFooter ? "gap-4" : "gap-2 min-[400px]:gap-2.5 sm:gap-3.5", className)}>
      <Image
        src={isFooter ? "/images/home/icons/star-footer.svg" : "/images/home/icons/star-header.svg"}
        alt=""
        aria-hidden
        width={isFooter ? 36 : 34}
        height={isFooter ? 36 : 34}
        className={isFooter ? "size-9" : "size-6 min-[400px]:size-7 sm:size-[34px]"}
      />
      <span className="flex flex-col gap-[3px] leading-none font-medium whitespace-nowrap">
        <span
          className={cn(
            "text-cream",
            isFooter ? "text-2xl tracking-[0.26em]" : "text-base tracking-[0.22em] min-[400px]:text-lg min-[400px]:tracking-[0.26em] sm:text-[21px]",
          )}
        >
          SKYA
        </span>
        <span className="text-[6px] tracking-[0.26em] text-cream/75 uppercase min-[400px]:text-[7px] min-[400px]:tracking-[0.3em] sm:text-[8px]">
          Thoughtfully Built
        </span>
      </span>
      <span aria-hidden className={cn("w-px bg-gold/60", isFooter ? "h-[34px]" : "h-6 min-[400px]:h-7 sm:h-8")} />
      <span
        className={cn(
          "font-serif leading-none font-medium whitespace-nowrap text-champagne",
          isFooter ? "text-2xl tracking-[0.34em]" : "text-base tracking-[0.26em] min-[400px]:text-xl min-[400px]:tracking-[0.32em] sm:text-2xl",
        )}
      >
        ALTURA
      </span>
    </span>
  );
}
