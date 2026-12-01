import { Collections } from "@/components/home/Collections";
import { CtaBanner } from "@/components/home/CtaBanner";
import { FeaturesBar } from "@/components/home/FeaturesBar";
import { Hero } from "@/components/home/Hero";
import { MissionVision } from "@/components/home/MissionVision";
import { OurStory } from "@/components/home/OurStory";
import { WhyUs } from "@/components/home/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesBar />
      <Collections />
      <OurStory />
      <MissionVision />
      <WhyUs />
      <CtaBanner />
    </>
  );
}
