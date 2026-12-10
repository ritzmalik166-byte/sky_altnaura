import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SkyaLogo } from "@/components/ui/SkyaLogo";

const VISIT_LINES = ["[Approved address]", "[Approved phone]"];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "WhatsApp", href: "https://wa.me/" },
];

const RERA_LINES = ["[Registration number]", "[Authority website]"];

const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Cookie settings", href: "/cookie-settings" },
];

function FooterHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-1.5 text-[12px] font-medium uppercase tracking-[0.24em] text-gold">
      {children}
    </h3>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-mist">
      <Container className="relative z-10 pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.8fr_1.35fr] lg:gap-6 xl:grid-cols-[480fr_248fr_248fr_304fr] xl:gap-0">
          {/* Brand */}
          <div>
            <SkyaLogo size="lg" />
            <p className="mt-[30px] font-serif text-[26px] italic leading-tight text-champagne">
              A higher sense of home.
            </p>
          </div>

          {/* Visit */}
          <div>
            <FooterHeading>Visit</FooterHeading>
            <address className="text-[16px] not-italic leading-[29px]">
              {VISIT_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>

          {/* Follow */}
          <div>
            <FooterHeading>Follow</FooterHeading>
            <ul className="text-[16px] leading-[29px]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    title={`SKYA on ${social.label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RERA */}
          <div className="flex gap-4">
            <div
              role="img"
              aria-label="RERA QR code placeholder"
              className="flex size-[88px] shrink-0 items-center justify-center rounded-md bg-cream text-[12px] text-body"
            >
              QR
            </div>
            <div>
              <FooterHeading>RERA</FooterHeading>
              <ul className="text-[16px] leading-[29px]">
                {RERA_LINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-[52px] border-t border-white/10 pt-[42px]">
          <p className="text-[14px] leading-[1.6] text-slate">
            [Project disclaimer from Client Servicing.] All images are
            artist&apos;s impressions or conceptual and are shown for
            illustration only.
          </p>

          <div className="mt-9 flex flex-col gap-4 text-[14px] text-slate sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 SKYA. All rights reserved.</p>
            <ul className="flex gap-6">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    title={link.label}
                    className="transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Oversized watermark word */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-12 h-[10vw] select-none overflow-hidden md:mt-20 xl:mt-[98px] xl:h-[131px]"
      >
        <p className="pl-[0.07em] text-center font-serif text-[20.8vw] leading-[0.72] tracking-[0.07em] text-[#2a2a29] xl:text-[300px]">
          ALTURA
        </p>
      </div>
    </footer>
  );
}
