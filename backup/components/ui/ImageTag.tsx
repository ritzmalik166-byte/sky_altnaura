import { cn } from "@/lib/cn";

type ImageTagProps = {
  children: string;
  tone?: "dark" | "light";
  className?: string;
};

/** Small pill placed on imagery, e.g. "CONCEPTUAL" or "ARTIST'S IMPRESSION". */
export function ImageTag({ children, tone = "dark", className }: ImageTagProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full px-3 text-[10px] font-medium uppercase tracking-[0.16em] md:text-[11px]",
        tone === "dark" ? "bg-navy/85 text-cream" : "bg-cream text-body",
        className,
      )}
    >
      {children}
    </span>
  );
}
