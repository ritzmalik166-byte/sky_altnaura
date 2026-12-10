/**
 * Joins class names and skips falsy values.
 * Keeps conditional Tailwind classes readable without an extra dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
