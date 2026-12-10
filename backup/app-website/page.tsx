import {
  AboutSection,
  AmenitiesSection,
  DayAtAlturaSection,
  DesignDetailSection,
  EnquireSection,
  FaqSection,
  FilmSection,
  HeroSection,
  LocationSection,
  MarqueeBand,
  ResidencesSection,
  ThoughtSection,
} from "@/features/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBand />
      <ThoughtSection />
      <DesignDetailSection />
      <DayAtAlturaSection />
      <ResidencesSection />
      <AmenitiesSection />
      <LocationSection />
      <FilmSection />
      <AboutSection />
      <FaqSection />
      <EnquireSection />
    </>
  );
}
