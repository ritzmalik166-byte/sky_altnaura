import Image from "next/image";
import Link from "next/link";
import { PiPlayFill } from "react-icons/pi";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ThoughtSection() {
  return (
    <section
      id="the-thought"
      aria-labelledby="thought-title"
      className="bg-cream py-20 md:py-28 xl:pb-[162px] xl:pt-[147px]"
    >
      <Container className="grid items-start gap-14 lg:grid-cols-[minmax(0,470px)_minmax(0,688px)] lg:justify-between lg:gap-10">
        {/* Copy */}
        <div className="lg:pt-12">
          <SectionEyebrow index="01" label="The Thought" />
          <SectionHeading
            title={
              <>
                The thought
                <br className="hidden lg:block" /> behind
              </>
            }
            accent="better living."
            id="thought-title"
            className="mt-7"
          />

          <blockquote className="mt-10 font-serif text-[22px] italic leading-[1.45] text-heading md:text-[26px]">
            “Before a place becomes a home, it begins with a question. How do we
            want to live?”
          </blockquote>

          <p className="mt-8 text-[16px] leading-[1.75] text-body md:text-[17px]">
            At SKYA, every plan starts with that question and with the people
            who will answer it each day. ALTURA is what that thinking looks like
            once it becomes a home.
          </p>

          <Link
            href="#the-film"
            title="Watch the SKYA ALTURA film"
            className="group mt-10 inline-flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.16em] text-heading md:text-[14px]"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-gold transition-colors group-hover:bg-gold">
              <PiPlayFill aria-hidden="true" className="size-3.5" />
            </span>
            Watch the film
          </Link>
        </div>

        {/* Image collage, positioned in percentages of the 688×627 design box */}
        <div className="relative aspect-[688/627] w-full">
          <div
            aria-hidden="true"
            className="absolute left-[27.3%] top-0 h-[89.2%] w-[72.7%] border border-gold/60"
          />

          <div className="absolute left-[23.8%] top-[3.8%] h-[89.2%] w-[72.7%] overflow-hidden">
            <Image
              src="/images/home/thought-gallery-living.jpg"
              alt="Sunlit living room with a gallery wall of framed photographs and a leather sofa"
              title="Gallery living room"
              fill
              sizes="(min-width: 1440px) 500px, (min-width: 1024px) 36vw, 72vw"
              className="object-cover"
            />
          </div>

          <div className="absolute left-0 top-[47.5%] h-[52.5%] w-[37.8%] bg-cream p-2 md:p-3">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/images/home/thought-reading-corner.jpg"
                alt="Reading corner with an orange armchair, plants and a striped rug"
                title="Reading corner"
                fill
                sizes="(min-width: 1440px) 260px, (min-width: 1024px) 19vw, 38vw"
                className="object-cover"
              />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="absolute left-[4%] top-[25.8%] font-serif text-[48px] italic leading-none text-[#e9dfcc] md:text-[72px] xl:text-[96px]"
          >
            01
          </span>

          <span className="absolute right-[1.2%] top-[39%] hidden text-[10px] md:block font-medium uppercase tracking-[0.3em] text-body/80 [writing-mode:vertical-rl] md:text-[11px]">
            Conceptual imagery
          </span>

          <div className="absolute right-[3.5%] top-[86%] bg-navy px-4 py-3 md:px-5 md:py-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold md:text-[11px]">
              Material study
            </p>
            <p className="mt-1 font-serif text-[16px] italic text-cream md:text-[20px]">
              Light, timber and quiet corners.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
