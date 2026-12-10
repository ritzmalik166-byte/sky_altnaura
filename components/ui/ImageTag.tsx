import { cn } from "@/lib/cn";

type ImageTagProps = {
  children: string;
  tone?: "dark" | "light";
  className?: string;
};

/** Small pill placed on imagery, e.g. "Conceptual" or "Artist's impression". */
export function ImageTag({ children, tone = "dark", className }: ImageTagProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-[20px] px-3 py-[7px] text-[10px] leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase",
        tone === "dark" ? "bg-navy/88 text-cream" : "bg-cream/88 text-body",
        className,
      )}
    >
      {children}
    </span>
  );
}
