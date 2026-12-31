import Image from "next/image";
import styles from "./about.module.css";

export default function MissionSection() {
  return (
    <section className={`${styles.section} ${styles.mission}`} aria-labelledby="mission-title">
      <div className={styles.copy}>
        <h2 id="mission-title" className={styles.title}>
          Our <span className={styles.accent}>Mission</span>
        </h2>
        <p className={styles.description}>
          Our mission is to empower students, professionals, and aspiring creators with practical digital skills, industry-focused learning, and real-world experience that prepares them for the future of technology and innovation. Through professional IT training, online mentorship, and creative digital solutions, Netcoder Technology aims to bridge the gap between classroom learning and the skills needed in the digital industry.
        </p>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/who-we-are/mission.webp"
          alt="Learner progressing toward career goals"
          width={768}
          height={768}
          sizes="(max-width: 700px) 90vw, 42vw"
        />
      </div>
    </section>
  );
}
