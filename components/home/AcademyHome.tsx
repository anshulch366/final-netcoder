"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/home.module.css";
import { scheduleIdleGsapReveal } from "@/lib/motion/gsapReveal";
import HeroSection from "./sections/hero";
import AboutNetcoderSection from "./sections/AboutNetcoderSection";
import WhoCanJoinSection from "./sections/WhoCanJoinSection";
import WhyNetcoderSection from "./sections/WhyNetcoderSection";
import LearningRoadmapSection from "./sections/LearningRoadmapSection";
import BlogSection from "./sections/BlogSection";
import PlacedStudentsSection from "./sections/PlacedStudentsSection";
import FaqSection from "./sections/FaqSection";

const CourseExplorerSection = dynamic(() => import("./sections/course-explorer"));
const StudentMenuSection = dynamic(() => import("./sections/student-menu"));
const FreeResourcesSection = dynamic(() => import("./sections/free-resources/FreeResourcesSection"));
const LearnerStories = dynamic(() => import("./sections/LearnerStories"));
const FounderSection = dynamic(() => import("./sections/founder"));
import EmployeeLanyards from "./sections/EmployeeLanyards";
const CallbackModal = dynamic(() => import("./CallbackModal"), { ssr: false });

export default function AcademyHome() {
  const homepageRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => scheduleIdleGsapReveal(homepageRef.current), []);

  return (
    <div className={styles.page} ref={homepageRef}>
      <main id="main">
        <HeroSection />
        <AboutNetcoderSection />
        <WhoCanJoinSection />
        <CourseExplorerSection />
        <LearningRoadmapSection />
        <WhyNetcoderSection />
        <StudentMenuSection />
        <FreeResourcesSection />
        <LearnerStories />
        <PlacedStudentsSection />
        <FounderSection />
        {/* <EmployeeLanyards /> */}
        <BlogSection />
        <FaqSection />
      </main>

      {modalOpen && (
        <CallbackModal
          open={modalOpen}
          heading="Request a Callback"
          initialProgram="Full Stack with AI Engineering"
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
