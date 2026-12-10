import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LOCATION } from "../data/home-content";

/** Map pins, as percent of the 680 × 560 map. */
const MAP_LABELS = [
  { name: "[WORK HUB]", x: 15.294, y: 18.214 },
  { name: "[SCHOOL]", x: 84.412, y: 14.643 },
  { name: "[HOSPITAL]", x: 69.118, y: 87.5 },
  { name: "[METRO / ROAD]", x: 14.118, y: 84.286 },
];

/**
 * 08 Location. In Figma this section is flagged "hidden on the live site until
 * the location is approved"; set `LOCATION_APPROVED` in page.tsx to false to hide it.
 */
export function LocationSection() {
  return (
    <section id="location" className="bg-cream py-20 md:py-28 lg:py-[150px]">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
        {/* Night-style map */}
        <div
          data-anim="iris"
          data-at="50% 64%"
          className="relative aspect-[680/560] w-full overflow-hidden rounded-md bg-navy lg:w-[53.125%] lg:shrink-0">
          <Image src="/images/home/location-map.svg" alt="" aria-hidden fill className="object-fill" />

          {MAP_LABELS.map((label, index) => (
            <span
              key={label.name}
              data-anim="wipe"
              data-delay={1.2 + index * 0.15}
              style={{ left: `${label.x}%`, top: `${label.y}%` }}
              className="absolute text-[8px] leading-[1.35] font-medium tracking-[0.16em] whitespace-nowrap text-champagne sm:text-[11px]"
            >
              {label.name}
            </span>
          ))}

          <p data-anim="wipe" data-delay="1" className="absolute top-[64.286%] left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-3xl bg-cream px-3 py-2 whitespace-nowrap sm:px-4 sm:py-2.5">
            <Image src="/images/home/icons/star-chip.svg" alt="" aria-hidden width={14} height={14} className="size-3.5" />
            <span className="text-[9px] leading-[1.35] font-medium tracking-[0.14em] text-heading uppercase sm:text-[11px]">
              {LOCATION.address}
            </span>
          </p>
        </div>

        {/* Text */}
        <div className="flex flex-col items-start lg:flex-1">
          <SectionLabel wide>{LOCATION.label}</SectionLabel>
          <DisplayHeading
            lead={LOCATION.lead}
            accent={LOCATION.accent}
            className="mt-6 max-w-[520px] text-h60 leading-[1.08] tracking-[-0.01em]"
          />
          <p data-anim="lines" className="mt-5 max-w-[440px] text-base leading-[1.65] text-body sm:text-[17px]">{LOCATION.intro}</p>

          <dl data-anim="louvres" className="mt-7 flex w-full flex-col">
            {LOCATION.travel.map((row) => (
              <div key={row.place} data-anim-item className="flex items-center justify-between gap-6 border-b border-line py-4">
                <dt className="text-[15px] leading-[1.35] text-heading sm:text-base">{row.place}</dt>
                <dd className="font-serif text-[22px] leading-[1.2] font-medium whitespace-nowrap text-bronze italic sm:text-2xl">
                  {row.time}
                </dd>
              </div>
            ))}
          </dl>

          <Button href={LOCATION.directionsHref} variant="outline-ink" arrow className="mt-7">
            Get directions
          </Button>
        </div>
      </Container>
    </section>
  );
}
