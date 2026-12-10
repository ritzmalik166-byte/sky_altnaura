import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TRAVEL_TIMES } from "../data/home-content";
import { LocationMap } from "./LocationMap";

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="bg-cream py-20 md:py-28 xl:pb-[150px] xl:pt-[147px]"
    >
      <Container>
        <p className="inline-flex rounded-full border border-dashed border-bronze/70 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-bronze md:text-[12px]">
          Hidden on the live site until the location is approved
        </p>

        <div className="mt-8 grid items-start gap-12 lg:mt-[63px] lg:grid-cols-[680fr_536fr] lg:gap-16">
          <LocationMap />

          <div className="lg:-mt-[29px]">
            <SectionEyebrow index="06" label="Location" />
            <SectionHeading
              id="location-title"
              xlSize={60}
              title="Close to what"
              accent="your week needs."
              className="mt-7"
            />
            <p className="mt-5 max-w-[460px] text-[16px] leading-[1.75] text-body md:text-[18px]">
              [Approved location line]. Travel times are verified before they
              appear here.
            </p>

            <dl className="mt-8 border-t border-stone">
              {TRAVEL_TIMES.map((item) => (
                <div
                  key={item.place}
                  className="flex items-center justify-between gap-4 border-b border-stone py-4"
                >
                  <dt className="text-[16px] leading-[1.75] text-heading md:text-[17px]">
                    {item.place}
                  </dt>
                  <dd className="font-serif text-[22px] italic leading-none text-bronze md:text-[26px]">
                    {item.time}
                  </dd>
                </div>
              ))}
            </dl>

            <PillLink
              href="https://maps.google.com/"
              title="Get directions to SKYA ALTURA"
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
              withArrow
              className="mt-7"
            >
              Get directions
            </PillLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
