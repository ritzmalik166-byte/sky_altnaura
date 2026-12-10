import { cn } from "@/lib/cn";

type DisplayHeadingProps = {
  /** First (upright) line. */
  lead: string;
  /** Second (italic accent) line. */
  accent: string;
  as?: "h1" | "h2";
  /** "light" for cream/sand sections, "dark" for navy sections. */
  tone?: "light" | "dark";
  /** Size, line-height, tracking and width utilities from the design. */
  className?: string;
  /** Put the accent on its own line (default) or let it run on. */
  inline?: boolean;
  /** Scroll reveal (lines rise out of a mask). On by default. */
  animate?: boolean;
};

/** Two-tone serif heading: an upright line followed by an italic accent line. */
export function DisplayHeading({
  lead,
  accent,
  as: Tag = "h2",
  tone = "light",
  className,
  inline = false,
  animate = true,
}: DisplayHeadingProps) {
  return (
    <Tag
      data-anim={animate ? "heading" : undefined}
      className={cn(
        "font-serif font-medium",
        tone === "dark" ? "text-cream" : "text-heading",
        className,
      )}
    >
      <span className={inline ? undefined : "block"}>{lead}</span>{" "}
      <em
        className={cn(
          "font-medium italic",
          inline ? undefined : "block",
          tone === "dark" ? "text-champagne" : "text-bronze",
        )}
      >
        {accent}
      </em>
    </Tag>
  );
}
