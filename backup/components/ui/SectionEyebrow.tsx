import { cn } from "@/lib/cn";

type SectionEyebrowProps = {
  /** Section number, e.g. "01" */
  index: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

/** "—— 01 · THE THOUGHT" label shown above every section heading. */
export function SectionEyebrow({
  index,
  label,
  tone = "light",
  className,
}: SectionEyebrowProps) {
  const color = tone === "light" ? "text-bronze" : "text-gold";

  return (
    <p
      className={cn(
        "flex items-center gap-3.5 text-[12px] font-medium uppercase tracking-[0.3em] md:text-[13px]",
        color,
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      <span>
        {index} · {label}
      </span>
    </p>
  );
}
