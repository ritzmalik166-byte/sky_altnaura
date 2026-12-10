export type NavLink = {
  label: string;
  href: string;
};

/** Main navigation. Each link points at a section id on the home page. */
export const NAV_LINKS: NavLink[] = [
  { label: "The Project", href: "/#the-project" },
  { label: "Design Thinking", href: "/#design-thinking" },
  { label: "Residences", href: "/#residences" },
  { label: "Location", href: "/#location" },
  { label: "About SKYA", href: "/#about" },
];

export const ENQUIRE_HREF = "/#enquire";
