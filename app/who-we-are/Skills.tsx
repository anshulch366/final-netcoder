import Image from "next/image";
import { Poppins } from "next/font/google";
import styles from "./Skills.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

type SkillsProps = {
  image?: string;
};

export default function Skills({
  image = "/images/who-we-are/practical-learning.webp",
}: SkillsProps) {
  return (
    <section
      className={`${poppins.className} ${styles.section}`}
      aria-labelledby="skills-heading"
    >
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 id="skills-heading">
              Building future ready skills through practical learning
            </h2>
            <p>
              At Netcoder Technology, we focus on hands-on learning that
              prepares students for real industry challenges. From live
              projects and collaborative assignments to internships and
              creative problem-solving, our approach helps learners develop
              technical expertise, professional confidence, and career-ready
              digital skills for the modern technology industry.
            </p>
          </div>
          <Image
            src={image}
            alt="Practical learning at Netcoder"
            width={768}
            height={768}
            className={styles.image}
          />
        </div>
        <div className={styles.panels}>
          <article tabIndex={0}>
            <h3>Project-Based Learning</h3>
            <p>Learn by working on live projects.</p>
          </article>
          <article tabIndex={0}>
            <h3>Skill Development &amp; Mentorship</h3>
            <p>Build technical expertise and confidence with guidance.</p>
          </article>
          <article tabIndex={0}>
            <h3>Community Engagement</h3>
            <p>Grow through collaborative assignments and teamwork.</p>
          </article>
          <article tabIndex={0}>
            <h3>Internship Opportunities</h3>
            <p>Get ready for real industry challenges.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
