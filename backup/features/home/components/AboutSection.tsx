import { StarMark } from "@/components/icons/StarMark";
import { Container } from "@/components/ui/Container";
import { PillLink } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PILLARS } from "../data/home-content";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-sand py-20 md:py-28 xl:pb-[150px] xl:pt-[146px]"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[700fr_580fr] lg:items-center lg:gap-0">
          <div>
            <StarMark className="size-12 text-gold md:size-16" />
            <SectionEyebrow index="08" label="About SKYA" className="mt-7" />
            <SectionHeading
              id="about-title"
              xlSize={92}
              title="Thoughtfully"
              accent="Built."
              size="lg"
              className="mt-6"
            />
          </div>

          <figure className="lg:mt-[60px]">
            <blockquote className="font-serif text-[24px] italic leading-[1.4] text-heading md:text-[30px]">
              “[Founder note, pending approval. Two or three sentences on why
              SKYA builds the way it does.]”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span
                role="img"
                aria-label="Founder photo placeholder"
                className="flex size-14 items-center justify-center rounded-full bg-[#d9d0bf] text-[10px] text-body"
              >
                Photo
              </span>
              <span>
                <span className="block text-[17px] text-heading">
                  [Founder name]
                </span>
                <span className="block text-[15px] text-body">
                  [Title], SKYA
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-[76px] lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.numeral}
              className="rounded-md bg-cream px-7 pb-9 pt-8"
            >
              <p className="font-serif text-[32px] italic leading-none text-gold">
                {pillar.numeral}
              </p>
              <h3 className="mt-6 font-serif text-[26px] leading-[1.2] text-heading xl:text-[28px]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.65] text-body md:text-[16px]">
                {pillar.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:mt-[72px]">
          <p className="text-[15px] text-body">
            Team profiles and photography from skya.co.in can be reused here
            once approved.
          </p>
          <PillLink
            href="https://skya.co.in/"
            title="Know more about SKYA"
            target="_blank"
            rel="noopener noreferrer"
            variant="navy"
            withArrow
            className="self-start sm:self-auto"
          >
            Know SKYA
          </PillLink>
        </div>
      </Container>
    </section>
  );
}
