import Link from "next/link";
import styles from "./dome-gallery.module.css";

const DOME_MOMENTS = [
  {
    image: "/images/academy/alumni-ananya.webp",
    title: "Classroom Focus",
    sub: "Mentor-led sessions",
  },
  {
    image: "/images/academy/classroom-session.webp",
    title: "Learning Together",
    sub: "Dharamshala campus",
  },
  {
    image: "/images/academy/learner-certificates.webp",
    title: "Cohort Milestones",
    sub: "Internship celebrations",
  },
  {
    image: "/images/academy/workshop-session.webp",
    title: "Hands-On Labs",
    sub: "Live project sprints",
  },
  {
    image: "/images/academy/student-award.webp",
    title: "Verified Progress",
    sub: "Certificates & awards",
  },
];

export default function StudentMenuSection() {
  return (
    <section
      className={styles.section}
      aria-labelledby="dome-gallery-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Campus Gallery</span>
          <h2 id="dome-gallery-heading" className={styles.title}>
            Real learners. <span className={styles.accent}>Real moments.</span>
          </h2>
          <p className={styles.subtitle}>
            A quiet look inside Netcoder classrooms, live workshops, and student celebrations across
            Dharamshala.
          </p>
        </header>

        <div className={styles.domeGrid}>
          {DOME_MOMENTS.map((item) => (
            <figure key={item.title} className={styles.domeCard}>
              <div className={styles.domeFrame}>
                <img src={item.image} alt={item.title} className={styles.domeImg} loading="lazy" />
              </div>
              <figcaption className={styles.caption}>
                <span className={styles.captionTitle}>{item.title}</span>
                <span className={styles.captionSub}>{item.sub}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.footerRow}>
          <Link href="/gallery" className={styles.galleryLink}>
            View full gallery <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
