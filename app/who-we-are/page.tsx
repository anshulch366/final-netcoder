import library from "@/components/resources/ResourceStudio.module.css";
import styles from "./about.module.css";
import WhoWeAreIntroSection from "./WhoWeAreIntroSection";
import MissionSection from "./MissionSection";
import Vision from "./Vision";
import Skills from "./Skills";
import TeamSection from "./TeamSection";
import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/who-we-are",
  "About Netcoder Technology in Dharamshala",
  "Founded in Dharamshala in 2016, Netcoder Technology teaches practical technology and creative skills and helps businesses build for the digital world.",
);

export default function WhoWeArePage() {
  return (
    <div className={`${library.studio} ${styles.page}`}>
      <WhoWeAreIntroSection />
      <MissionSection />
      <Vision />
      <Skills />
      <TeamSection />
    </div>
  );
}
