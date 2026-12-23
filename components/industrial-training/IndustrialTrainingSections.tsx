import HeroSection from "./sections/HeroSection";
import { AlumniSection, ClosingSections, FeesSection, HiringSection, LearningSection, MarqueeSection, ServicesSection, TimelineSection } from "./sections/ProgramSections";

export type TrainingSectionContent = {
  hero: string;
  marquee: string;
  services: string;
  learning: string;
  fees: string;
  timeline: string;
  hiring: string;
  alumni: string;
  closing: string;
};

export default function IndustrialTrainingSections({ content }: { content: TrainingSectionContent }) {
  return (
    <>
      <HeroSection html={content.hero} />
      <MarqueeSection html={content.marquee} />
      <ServicesSection html={content.services} />
      <LearningSection html={content.learning} />
      <FeesSection html={content.fees} />
      <TimelineSection html={content.timeline} />
      <HiringSection html={content.hiring} />
      <AlumniSection html={content.alumni} />
      <ClosingSections html={content.closing} />
    </>
  );
}
