import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ImageTag } from "@/components/ui/ImageTag";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquireForm } from "./EnquireForm";

/** Living room photo seen through a window frame with a gold sill. */
function WindowImage() {
  const bar = "absolute bg-navy";
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-3">
      <div className="relative aspect-[516/698] overflow-hidden border-2 border-gold">
        <Image
          src="/images/home/enquire-living-room.jpg"
          alt="Calm living room with a cream sofa, wall clock and round coffee table"
          title="Living room"
          fill
          sizes="(min-width: 1440px) 516px, (min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(14,23,38,0.6)_0%,rgba(14,23,38,0)_40%)]"
        />

        {/* Window mullions */}
        <span aria-hidden="true" className={`${bar} inset-y-0 left-1/2 w-2 -translate-x-1/2`} />
        <span aria-hidden="true" className={`${bar} inset-x-0 top-[33%] h-2`} />
        <span aria-hidden="true" className={`${bar} inset-x-0 top-[66.6%] h-2`} />

        <ImageTag className="absolute left-5 top-5">Conceptual</ImageTag>

        <p className="absolute bottom-8 left-8 right-8 font-serif text-[22px] italic leading-[1.3] text-cream md:bottom-10 md:left-10 md:text-[26px]">
          “A home is the one place
          <br />
          where every detail is felt.”
        </p>
      </div>

      {/* Sill */}
      <span
        aria-hidden="true"
        className="absolute -inset-x-5 bottom-0 h-3 bg-gold"
      />
    </div>
  );
}

export function EnquireSection() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="bg-navy py-20 text-cream md:py-28 xl:pb-[117px] xl:pt-[141px]"
    >
      <Container className="grid gap-14 lg:grid-cols-[520fr_664fr] lg:gap-24">
        <div className="order-2 px-5 lg:order-1 lg:px-0 lg:pt-3">
          <WindowImage />
        </div>

        <div className="order-1 lg:order-2">
          <SectionEyebrow index="10" label="Enquire" tone="dark" />
          <SectionHeading
            id="enquire-title"
            xlSize={78}
            title="Let’s talk about"
            accent="your next home."
            tone="dark"
            className="mt-7"
          />
          <p className="mt-5 max-w-[510px] text-[16px] leading-[1.6] text-mist md:text-[18px] md:leading-[1.55]">
            Share a few details and someone from the SKYA team will call you at
            a time that suits you.
          </p>
          <EnquireForm />
        </div>
      </Container>
    </section>
  );
}
