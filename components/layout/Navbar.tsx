"use client";

import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { Button, RollingLabel } from "@/components/ui/Button";
import { LogoLockup } from "@/components/ui/LogoLockup";
import { cn } from "@/lib/cn";
import { ENQUIRE_HREF, NAV_LINKS } from "./navigation";

const MENU_EASE = [0.76, 0, 0.24, 1] as const;
const MENU_OUT = [0.19, 1, 0.22, 1] as const;

/** Panel rolls down from the header like a blind, and back up on close (after the links leave). */
const MENU_PANEL: Variants = {
  closed: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.6, ease: MENU_EASE, delay: 0.18 } },
  open: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.75, ease: MENU_EASE } },
};
const MENU_LIST: Variants = {
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.075, delayChildren: 0.35 } },
};
/** Each row only passes its state down to the rule, number and label. */
const MENU_ITEM: Variants = { closed: {}, open: {} };
const MENU_RULE: Variants = {
  closed: { scaleX: 0, transition: { duration: 0.3, ease: "easeIn" } },
  open: { scaleX: 1, transition: { duration: 0.9, ease: MENU_OUT } },
};
const MENU_RISE: Variants = {
  closed: { y: "110%", transition: { duration: 0.3, ease: "easeIn" } },
  open: { y: "0%", transition: { duration: 0.9, ease: MENU_OUT, delay: 0.08 } },
};
const MENU_FADE: Variants = {
  closed: { opacity: 0, x: -8, transition: { duration: 0.2 } },
  open: { opacity: 1, x: 0, transition: { duration: 0.7, ease: MENU_OUT, delay: 0.2 } },
};
const MENU_FOOT: Variants = {
  closed: { opacity: 0, y: 24, transition: { duration: 0.25 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.8, ease: MENU_OUT, delay: 0.75 } },
};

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
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-3 px-5 min-[400px]:px-6 sm:h-16 sm:px-10 xl:h-[88px] xl:px-12">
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
                    {/* Hover: letters roll, a gold rule is drawn under the link, the other links step back.
                        The active section is marked by colour only (no underline). */}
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
                        className="absolute inset-x-0 -bottom-[7px] h-px origin-right scale-x-0 bg-gold transition-[scale] duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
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
              className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-cream/25 bg-navy/30 backdrop-blur-[12px] sm:size-12 xl:hidden"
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

      {/* Mobile / tablet menu: the panel drops like a blind, rules are drawn, links rise out of their masks */}
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              id="mobile-menu"
              data-lenis-prevent
              initial="closed"
              animate="open"
              exit="closed"
              variants={MENU_PANEL}
              className="fixed inset-0 -z-10 flex flex-col bg-navy px-6 pt-24 pb-8 sm:px-10 sm:pt-28 sm:pb-10 xl:hidden"
            >
              <motion.nav aria-label="Mobile" className="flex-1 overflow-y-auto" variants={MENU_LIST}>
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <motion.li key={link.id} className="relative" variants={MENU_ITEM}>
                      {index === 0 && (
                        <motion.span
                          aria-hidden
                          variants={MENU_RULE}
                          className="absolute inset-x-0 top-0 h-px origin-left bg-cream/12"
                        />
                      )}
                      <Link
                        href={link.href}
                        title={link.label}
                        onClick={closeMenu}
                        className="group flex items-baseline gap-4 overflow-hidden py-4 font-serif text-[24px] leading-[1.1] font-medium text-cream transition-colors duration-300 hover:text-champagne sm:gap-5 sm:py-5 sm:text-[30px]"
                      >
                        <motion.span variants={MENU_FADE} className="w-6 shrink-0 font-serif text-sm text-gold italic [font-variant-numeric:lining-nums] sm:text-base">
                          0{index + 1}
                        </motion.span>
                        <motion.span
                          variants={MENU_RISE}
                          className="block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2"
                        >
                          {link.label}
                        </motion.span>
                      </Link>
                      <motion.span
                        aria-hidden
                        variants={MENU_RULE}
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-cream/12"
                      />
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>
              <motion.div variants={MENU_FOOT} className="mt-8 sm:hidden">
                <Button href={ENQUIRE_HREF} variant="gold" arrow title="Enquire" onClick={closeMenu} className="w-full">
                  Enquire
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
