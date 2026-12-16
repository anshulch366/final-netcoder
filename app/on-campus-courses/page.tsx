import HeroSection from "@/components/on-campus-courses/sections/HeroSection";
import CurriculumSection from "@/components/on-campus-courses/sections/CurriculumSection";
import TechnologiesSection from "@/components/on-campus-courses/sections/TechnologiesSection";
import NextStepSection from "@/components/on-campus-courses/sections/NextStepSection";
import styles from "@/components/on-campus-courses/on-campus-courses.module.css";
import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/on-campus-courses",
  "On-Campus Courses in Dharamshala | Netcoder Technology",
  "Explore on-campus courses in design, development, marketing, analytics, and cybersecurity at Netcoder Technology in Dharamshala.",
);

export default function OnCampusCoursesPage() {
  return (
    <main className={styles.page}>
      <HeroSection />
      <CurriculumSection />
      <TechnologiesSection />
      <NextStepSection />
    </main>
  );
}
