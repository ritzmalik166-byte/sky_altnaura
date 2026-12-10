"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { Button, RollingLabel } from "@/components/ui/Button";
import { LogoLockup } from "@/components/ui/LogoLockup";
import { cn } from "@/lib/cn";
import { ENQUIRE_HREF, NAV_LINKS } from "./navigation";

/**
 * Fixed site header.
 * At the top of the page it sits inside the hero frame exactly as in Figma
 * (40px from the top, frosted nav pill); once the page scrolls it docks to the
 * top with a navy glass background. Below xl the nav pill becomes a menu.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(NAV_LINKS[0].id);
  const lenis = useLenis();

  // Docked state after a small scroll.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < window.innerHeight * 0.5) setActiveId(NAV_LINKS[0].id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section in view.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Above the first section (hero), keep the first link active.
        if (window.scrollY < window.innerHeight * 0.5) {
          setActiveId(NAV_LINKS[0].id);
          return;
        }
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Freeze page scroll while the mobile menu is open.
  useEffect(() => {
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen, lenis]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,padding,border-color] duration-500",
          scrolled
            ? "border-b border-cream/10 bg-navy/85 py-3 backdrop-blur-md"
            : "border-b border-transparent pt-4 sm:pt-6 xl:pt-10",
        )}
      >
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-6 sm:h-16 sm:px-10 xl:h-[88px] xl:px-12">
          <Link href="/#top" title="SKYA ALTURA home" onClick={closeMenu} aria-label="SKYA ALTURA, back to top">
            <LogoLockup />
          </Link>

          {/* Desktop nav (frosted pill) */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="group/nav flex items-center gap-[34px] rounded-[30px] border border-cream/16 bg-navy/30 px-[30px] py-[15px] backdrop-blur-[12px]">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    {/* Hover: letters roll, a gold rule is drawn under the link, the other links step back */}
                    <Link
                      href={link.href}
                      title={link.label}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group relative block text-xs leading-none font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-500 group-hover/nav:text-cream/45 hover:text-cream! focus-visible:text-cream!",
                        isActive ? "text-cream" : "text-cream/78",
                      )}
                    >
                      <RollingLabel text={link.label} className="-my-[0.1em]" />
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-x-0 -bottom-[7px] h-px bg-gold transition-[scale] duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
                          isActive
                            ? "origin-left scale-x-100"
                            : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex">
              <Button href={ENQUIRE_HREF} variant="gold" size="sm" arrow title="Enquire">
                Enquire
              </Button>
            </span>

            {/* Menu toggle (below xl) */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="relative flex size-12 items-center justify-center rounded-full border border-cream/25 bg-navy/30 backdrop-blur-[12px] xl:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-cream transition-transform duration-300",
                  menuOpen ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-cream transition-transform duration-300",
                  menuOpen ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cn(
          "fixed inset-0 -z-10 flex flex-col bg-navy px-6 pt-28 pb-10 transition-opacity duration-500 sm:px-10 xl:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
          <ul className="flex flex-col border-t border-cream/12">
            {NAV_LINKS.map((link, index) => (
              <li key={link.id} className="border-b border-cream/12">
                <Link
                  href={link.href}
                  title={link.label}
                  onClick={closeMenu}
                  className="flex items-baseline gap-5 py-5 font-serif text-[34px] leading-none font-medium text-cream transition-colors hover:text-champagne sm:text-5xl"
                >
                  <span className="font-serif text-lg text-gold italic">0{index + 1}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button href={ENQUIRE_HREF} variant="gold" arrow title="Enquire" onClick={closeMenu} className="mt-8">
          Enquire
        </Button>
      </div>
    </header>
  );
}
