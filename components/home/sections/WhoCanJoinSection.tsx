import styles from "./who-can-join.module.css";

const AUDIENCES = [
  "Students",
  "Working Professionals",
  "Job Seekers",
  "Content Creator",
];

export default function WhoCanJoinSection() {
  return (
    <section
      id="who-can-join"
      className={styles.section}
      aria-labelledby="who-can-join-heading"
      data-scroll-reveal
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="who-can-join-heading" className={styles.title}>
            <span className={styles.accent}>Who Can Join</span> Our Courses And Training Programs?
          </h2>
          <p className={styles.subtitle}>
            Our programs are open to students, graduates, working professionals, and entrepreneurs.
            Whether you&apos;re just starting your journey in technology or aiming to upgrade your
            skills, we provide a supportive learning path for every level.
          </p>
        </div>

        <div className={styles.grid}>
          {AUDIENCES.map((label) => (
            <div key={label} className={styles.card}>
              <span className={styles.cardLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
