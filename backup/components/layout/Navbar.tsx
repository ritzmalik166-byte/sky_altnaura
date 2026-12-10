"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { PiArrowRight, PiList, PiX } from "react-icons/pi";
import { SkyaLogo } from "@/components/ui/SkyaLogo";
import { cn } from "@/lib/cn";
import { ENQUIRE_HREF, NAV_LINKS } from "./navigation";

/** Scroll distance after which the bar gets a solid background. */
const SOLID_AFTER_PX = 40;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const lenis = useLenis(({ scroll }) => {
    setIsScrolled(scroll > SOLID_AFTER_PX);
  });

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!lenis) return;
    if (isMenuOpen) lenis.stop();
    else lenis.start();
  }, [isMenuOpen, lenis]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-500",
        isScrolled || isMenuOpen
          ? "bg-navy/95 py-3 shadow-[0_1px_0_rgba(198,164,106,0.15)] backdrop-blur-md"
          : "bg-transparent py-5 md:py-8 xl:py-[60px]",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10 lg:px-6 xl:px-12"
      >
        <SkyaLogo className="shrink-0" />

        {/* Desktop links */}
        <ul className="hidden h-12 items-center rounded-full border border-white/10 bg-navy/45 px-2 backdrop-blur-md lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                title={link.label}
                className="block whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-cream/80 transition-colors hover:text-cream xl:px-[17px] xl:text-[13px] xl:tracking-[0.12em]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href={ENQUIRE_HREF}
            title="Enquire about SKYA ALTURA"
            className="hidden h-12 shrink-0 items-center gap-2.5 rounded-full bg-gold px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-navy transition-colors hover:bg-champagne sm:inline-flex"
          >
            Enquire
            <PiArrowRight aria-hidden="true" className="size-4" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-cream lg:hidden"
          >
            {isMenuOpen ? (
              <PiX aria-hidden="true" className="size-5" />
            ) : (
              <PiList aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows] duration-500 lg:hidden",
          isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-5 pb-8 pt-6 md:px-10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  title={link.label}
                  onClick={closeMenu}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="block border-b border-white/10 py-4 font-serif text-[28px] text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-6 sm:hidden">
              <Link
                href={ENQUIRE_HREF}
                title="Enquire about SKYA ALTURA"
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-gold px-6 text-[13px] font-medium uppercase tracking-[0.12em] text-navy"
              >
                Enquire
                <PiArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
