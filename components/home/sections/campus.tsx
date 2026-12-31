import styles from "@/app/home.module.css";
import Image from "next/image";
import Link from "next/link";
import { MailIcon, LocationPinIcon } from "../AcademyIcons";
import { useState } from "react";

type Props = {
  openCallbackModal: (heading?: string, prefillProgram?: string) => void;
};

export default function CampusSection({ openCallbackModal }: Props) {
  const [campusMode, setCampusMode] = useState<"campus" | "online">("campus");
  return (
    <section id="campus" className={styles.sectionSubtle} aria-labelledby="campus-heading" data-scroll-reveal>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.partnersEyebrow}>Learn your way</span>
          <h2 id="campus-heading" className={styles.sectionTitle}>Join us on campus or online</h2>
          <p className={styles.sectionSubtitle}>
            Choose the learning setup that works for you and explore the next step with our team.
          </p>
        </div>

        <div className={styles.campusTabs} role="group" aria-label="Learning locations">
          <button type="button" aria-pressed={campusMode === "campus"} className={campusMode === "campus" ? styles.campusTabActive : styles.campusTab} onClick={() => setCampusMode("campus")}>Dharamshala campus</button>
          <button type="button" aria-pressed={campusMode === "online"} className={campusMode === "online" ? styles.campusTabActive : styles.campusTab} onClick={() => setCampusMode("online")}>Live online</button>
        </div>

        <div className={styles.campusCard} aria-live="polite">
          <div className={styles.campusInfo}>
            <span className={styles.monoEyebrow}>{campusMode === "campus" ? "Official Campus HQ" : "Live online learning"}</span>
            <h3>{campusMode === "campus" ? "Netcoder Dharamshala Center" : "Learn with Netcoder from anywhere"}</h3>
            <p>{campusMode === "campus"
              ? "1st Floor, Above Gramin Bank, Near Govt. ITI, Dari, Dharamshala, Himachal Pradesh (176057)"
              : "Join instructor-led sessions online, work through practical assignments, and get feedback from your mentor."}</p>
            <div className={styles.campusContactRow}>
              <span className={styles.campusMetaItem}>
                <MailIcon className={styles.iconPrimaryXs} />
                <span>info@netcoder.in</span>
              </span>
              {campusMode === "campus" && <span className={styles.campusMetaItem}>
                <LocationPinIcon className={styles.iconPrimaryXs} />
                <span>+91 98167 32055 · Mon–Sat, 10 AM–5 PM</span>
              </span>}
            </div>
            <div className={styles.cardActions}>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => openCallbackModal(campusMode === "campus" ? "Book Dharamshala Campus Visit" : "Ask about online classes")}
              >
                {campusMode === "campus" ? "Request campus visit" : "Talk to a counselor"}
              </button>
              <Link href={campusMode === "campus" ? "/on-campus-courses" : "/web-app-online"} className={styles.btnSecondary}>
                {campusMode === "campus" ? "Explore campus programs" : "Explore online programs"}
              </Link>
            </div>
          </div>

          <div className={styles.campusPhotoWrap}>
            <Image
              src={campusMode === "campus" ? "/images/courses/learning-studio.webp" : "/images/auth/hero-headphones.webp"}
              alt={campusMode === "campus" ? "Learners working together in a classroom" : "A learner joining an online class"}
              fill
              sizes="(max-width: 960px) 100vw, 48vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
