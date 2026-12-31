import Image from "next/image";
import styles from "./about.module.css";

const learningBenefits = [
  "Project-Based Learning",
  "Community Engagement",
  "Skill Development & Mentorship",
  "Internship Opportunities",
];

export default function PracticalLearningSection() {
  return (
    <section className={`${styles.section} ${styles.learning}`} aria-labelledby="learning-title">
      <div className={styles.copy}>
        <h2 id="learning-title" className={styles.title}>
          Building Future Ready Skills Through <span className={styles.accent}>Practical Learning</span>
        </h2>
        <p className={styles.description}>
          At Netcoder Technology, we focus on hands-on learning that prepares students for real industry challenges. From live projects and collaborative assignments to internships and creative problem-solving, our approach helps learners develop technical expertise, professional confidence, and career-ready digital skills for the modern technology industry.
        </p>
        <ul className={styles.features}>
          {learningBenefits.map((benefit) => (
            <li key={benefit}>
              <span className={styles.check} aria-hidden="true" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/who-we-are/practical-learning.webp"
          alt="Learner using digital tools to build practical skills"
          width={768}
          height={768}
          sizes="(max-width: 700px) 90vw, 42vw"
        />
      </div>
    </section>
  );
}
