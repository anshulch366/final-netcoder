"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircleIcon } from "./AcademyIcons";
import styles from "@/app/home.module.css";
import HeroSection from "./sections/hero";
import AboutNetcoderSection from "./sections/AboutNetcoderSection";
import WhoCanJoinSection from "./sections/WhoCanJoinSection";
import WhyNetcoderSection from "./sections/WhyNetcoderSection";
import TopRatedCoursesSection from "./sections/top-rated-courses";
import CourseExplorerSection from "./sections/course-explorer";
import StudentMenuSection from "./sections/student-menu";
import FreeResourcesSection from "./sections/free-resources/FreeResourcesSection";
import TracksSection from "./sections/tracks";
import PlacementsSection from "./sections/placements";
import LearnerGallerySection from "./sections/learner-gallery/LearnerGallerySection";
import StudentViewsSection from "./sections/student-views";
import CampusSection from "./sections/campus";
import FounderSection from "./sections/founder";
import EmployeeLanyards from "./sections/EmployeeLanyards";
import MentorsSection from "./sections/mentors";
import LearnerStories from "./sections/LearnerStories";


gsap.registerPlugin(useGSAP);

export default function AcademyHome() {

  const homepageRef = useRef<HTMLDivElement>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState("Request a Callback");
  const [modalProgram, setModalProgram] = useState("Full Stack with AI Engineering");
  const [modalName, setModalName] = useState("");
  const [modalPhone, setModalPhone] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  useEffect(() => {
    if (!modalOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  function openCallbackModal(heading = "Request a Callback", prefillProgram?: string) {
    setModalHeading(heading);
    if (prefillProgram) setModalProgram(prefillProgram);
    setModalSubmitted(false);
    setModalOpen(true);
  }

  function handleModalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!modalName.trim() || !/^\d{10}$/.test(modalPhone)) return;
    setModalSubmitted(true);
  }

  useGSAP(() => {
    const root = homepageRef.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);
      const hero = gsap.timeline({ defaults: { ease: "power2.out" } });
      hero
        .fromTo("[data-hero-copy]", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.65 })
        .fromTo("[data-hero-visual]", { autoAlpha: 0, scale: 0.975 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, "-=0.32");

      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]", root).forEach((section) => {
        gsap.fromTo(section,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-stagger]", root).forEach((group) => {
        const items = Array.from(group.children).filter((item): item is HTMLElement => item instanceof HTMLElement);
        if (!items.length) return;
        gsap.fromTo(items,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.075,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          },
        );
      });
    });

    return () => motion.revert();
  }, { scope: homepageRef });

  return (
    <div className={styles.page} ref={homepageRef}>
      <main id="main">
        <HeroSection />

        <AboutNetcoderSection />

        <WhoCanJoinSection />
        <WhyNetcoderSection />

        {/* <TopRatedCoursesSection /> */}

        <CourseExplorerSection />

        <StudentMenuSection />

        <FreeResourcesSection />

 
        {/* 4. Student Placements and Industry Demand */}
 
        {/* Learner thumbnail gallery */}
        {/* <LearnerGallerySection /> */}
        <LearnerStories />


        {/* 10. Student Views */}
        {/* <StudentViewsSection /> */}

        {/* 12. Dharamshala Campus Only */}
        {/* <CampusSection openCallbackModal={openCallbackModal} /> */}

        {/* 15. Founder's Message */}
        <FounderSection />
        <EmployeeLanyards />

        {/* 16. Meet the Mentors */}
        {/* <MentorsSection /> */}
      </main>

      {/* Callback / Enrollment Modal */}
      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHead}>
              <h3 id="callback-modal-title">{modalHeading}</h3>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setModalOpen(false)}
                aria-label="Close callback dialog"
              >
                &times;
              </button>
            </div>

            {modalSubmitted ? (
              <div className={styles.formSuccessBox} role="status">
                <div className={styles.successHeader}>
                  <CheckCircleIcon className={styles.iconMd} />
                  <h3>Request Received!</h3>
                </div>
                <p>
                  Thank you, {modalName}. Our Netcoder mentor desk will call you at {modalPhone} regarding{" "}
                  <strong>{modalProgram}</strong>.
                </p>
                <div className={styles.successActions}>
                  <Link href="/login" className={styles.btnPrimarySm} onClick={() => setModalOpen(false)}>
                    Go to Student LMS &rarr;
                  </Link>
                  <button type="button" className={styles.btnSecondarySm} onClick={() => setModalOpen(false)}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className={styles.modalSubtitle}>
                  Speak with a Netcoder academic counselor for syllabus details, batch timings, and scholarship options.
                </p>
                <form onSubmit={handleModalSubmit} className={styles.demoForm}>
                  <div className={styles.formField}>
                    <label htmlFor="modal-name">Full Name</label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="Full Name"
                      value={modalName}
                      onChange={(e) => setModalName(e.target.value.replace(/[^\p{L}\p{M} ]/gu, ""))}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="modal-phone">Phone Number (+91)</label>
                    <input
                      id="modal-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Enter a 10-digit phone number"
                      required
                      placeholder="9876543210"
                      value={modalPhone}
                      onChange={(e) => setModalPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="modal-program">Program</label>
                    <select
                      id="modal-program"
                      value={modalProgram}
                      onChange={(e) => setModalProgram(e.target.value)}
                    >
                      <option>Full Stack with AI Engineering</option>
                      <option>Data Science &amp; Analytics</option>
                      <option>Digital Marketing</option>
                      <option>Cyber Security</option>
                      <option>Graphic Design</option>
                    </select>
                  </div>
                  <button type="submit" className={styles.btnPrimaryFull}>
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
