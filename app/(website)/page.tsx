import { ScrollChoreography } from "@/components/motion/ScrollChoreography";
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

/**
 * The Figma design marks the Location section "hidden on the live site until the
 * location is approved". Set to false to hide it.
 */
const LOCATION_APPROVED = true;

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
      {LOCATION_APPROVED && <LocationSection />}
      <FilmSection />
      <AboutSection />
      <FaqSection />
      <EnquireSection />
      {/* Scroll animations: mounted last so it runs once every section has hydrated */}
      <ScrollChoreography />
    </>
  );
}
