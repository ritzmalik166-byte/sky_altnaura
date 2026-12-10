import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoLockup } from "@/components/ui/LogoLockup";

const FOLLOW_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "WhatsApp", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Privacy policy", href: "#" },
  { label: "Cookie settings", href: "#" },
];

/** Small gold column heading in the footer. */
function ColumnTitle({ children }: { children: string }) {
  return <p className="text-[11px] leading-none font-medium tracking-[0.2em] text-gold uppercase">{children}</p>;
}

const columnText = "text-sm leading-[1.35] text-cream/80";

/** Site footer (Figma "13 Footer"). */
export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-16 lg:pt-[100px]">
      <Container className="flex flex-col gap-10">
        {/* Top row */}
        <div className="grid grid-cols-1 gap-10 border-b border-cream/12 pb-12 sm:grid-cols-2 lg:grid-cols-3 lg:pb-14 xl:flex xl:gap-12">
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-3 xl:flex-1">
            <Link href="/#top" title="SKYA ALTURA home" className="w-fit">
              <LogoLockup variant="footer" />
            </Link>
            <p className="font-serif text-[26px] leading-none font-medium whitespace-nowrap text-champagne italic">
              A higher sense of home.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 xl:w-[200px]">
            <ColumnTitle>Visit</ColumnTitle>
            <p className={columnText}>[Approved address]</p>
            <p className={columnText}>[Approved phone]</p>
          </div>

          <div className="flex flex-col gap-2.5 xl:w-[200px]">
            <ColumnTitle>Follow</ColumnTitle>
            <ul className="flex flex-col gap-2.5">
              {FOLLOW_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} title={link.label} className={`${columnText} transition-colors hover:text-champagne`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 sm:col-span-2 lg:col-span-1">
            <div className="flex size-[88px] shrink-0 items-center justify-center rounded-[4px] bg-cream text-[11px] text-body">
              QR
            </div>
            <div className="flex flex-col gap-2.5 xl:w-[200px]">
              <ColumnTitle>RERA</ColumnTitle>
              <p className={columnText}>[Registration number]</p>
              <p className={columnText}>[Authority website]</p>
            </div>
          </div>
        </div>

        <p className="max-w-[960px] text-xs leading-[1.7] text-cream/55">
          [Project disclaimer from Client Servicing.] All images are artist’s impressions or conceptual and are shown for
          illustration only.
        </p>

        <div className="flex flex-col-reverse gap-4 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SKYA. All rights reserved.</p>
          <ul className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} title={link.label} className="transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/*
          Giant wordmark. Sized from its own container width (cqw) so all six letters
          always fit on one line on any screen, and each letter sits in its own mask
          with room for the full glyph, so nothing is cropped. The letters rise out of
          a gold baseline like a skyline as the footer scrolls into view.
        */}
        <div aria-hidden data-anim="giant" className="@container relative select-none">
          <div className="flex justify-between font-serif text-[21cqw] leading-none font-medium text-gold/16">
            {"ALTURA".split("").map((letter, index) => (
              <span key={index} className="group/letter overflow-hidden px-[0.02em] pt-[0.08em] pb-[0.1em]">
                <span
                  data-giant-letter
                  className="block transition-[color,translate] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-[0.06em] hover:text-gold/45"
                >
                  {letter}
                </span>
              </span>
            ))}
          </div>
          <span data-giant-line className="absolute inset-x-0 bottom-[0.1em] block h-px origin-center bg-gold/40 text-[21cqw]" />
        </div>
      </Container>
    </footer>
  );
}
