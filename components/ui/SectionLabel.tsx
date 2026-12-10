import { cn } from "@/lib/cn";

type SectionLabelProps = {
  children: string;
  /** "light" for cream/sand sections (bronze), "dark" for navy sections (gold). */
  tone?: "light" | "dark";
  /** Some labels in the design use slightly wider tracking. */
  wide?: boolean;
  className?: string;
};

/** Gold rule + small uppercase label shown above every section heading. */
export function SectionLabel({ children, tone = "light", wide = false, className }: SectionLabelProps) {
  const colour = tone === "dark" ? "text-gold" : "text-bronze";

  return (
    <p data-anim="label" className={cn("flex items-center gap-3.5", colour, className)}>
      <span aria-hidden className="h-px w-10 shrink-0 bg-current" />
      <span
        className={cn(
          "text-[11px] leading-none font-medium whitespace-nowrap uppercase sm:text-xs",
          wide ? "tracking-[0.28em]" : "tracking-[0.26em]",
        )}
      >
        {children}
      </span>
    </p>
  );
}
