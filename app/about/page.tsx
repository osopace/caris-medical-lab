import { AboutHero } from "@/components/about/AboutHero";
import { AboutStats } from "@/components/about/AboutStats";
import { OurStory } from "@/components/about/OurStory";
import { BloodBankSection } from "@/components/about/BloodBankSection";
import { MissionVision } from "@/components/about/MissionVision";
import { CoreValues } from "@/components/about/CoreValues";
import { TeamSection } from "@/components/about/TeamSection";
import { Certifications } from "@/components/about/Certifications";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStats />
      <OurStory />
      <BloodBankSection />
      <MissionVision />
      <CoreValues />
      <TeamSection />
      <Certifications />
    </>
  );
}
