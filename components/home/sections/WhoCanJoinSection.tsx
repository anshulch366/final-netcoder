import styles from "./who-can-join.module.css";

const AUDIENCES = [
  {
    label: "Students",
    description: "Build in-demand skills, gain practical experience, and get career-ready.",
    icon: (
      <>
        <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
        <path d="M6.5 11.1v5.1c3.1 2.4 7.9 2.4 11 0v-5.1M21.5 9v6" />
      </>
    ),
  },
  {
    label: "Working Professionals",
    description: "Upgrade your skills, stay relevant with industry trends, and grow your career.",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
      </>
    ),
  },
  {
    label: "Job Seekers",
    description: "Gain job-ready skills, build a strong portfolio, and improve your chances of getting hired.",
    icon: (
      <>
        <circle cx="10" cy="9" r="6" />
        <path d="m14.5 13.5 6 6M7.5 10a2.5 2.5 0 1 1 5 0M6.5 14a4.5 4.5 0 0 1 7 0" />
      </>
    ),
  },
  {
    label: "Content Creators",
    description: "Learn the right tools and techniques to create engaging content and grow your audience.",
    icon: (
      <>
        <rect x="2.5" y="6" width="13" height="12" rx="2" />
        <path d="m15.5 10 6-3v10l-6-3" />
        <path d="m8 9 4 3-4 3V9Z" />
      </>
    ),
  },
];

export default function WhoCanJoinSection() {
  return (
    <section
      id="who-can-join"
      className={styles.section}
      aria-labelledby="who-can-join-heading"
      data-scroll-reveal
    >
      <div className={styles.bgLayer} aria-hidden="true">
        <img
          src="/site-assets/images/who-can-join-dhauladhar.jpg"
          alt=""
          className={styles.bgImage}
        />
        <div className={styles.bgFade} />
      </div>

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

        <ul className={styles.audienceGrid}>
          {AUDIENCES.map(({ label, description, icon }) => (
            <li key={label} className={styles.card}>
              <span className={styles.iconWrap} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </span>
              <h3 className={styles.cardTitle}>{label}</h3>
              <p className={styles.cardDescription}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
