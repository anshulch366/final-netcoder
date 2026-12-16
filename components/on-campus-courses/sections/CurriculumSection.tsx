import Link from "next/link";
import { campusPrograms } from "@/data/on-campus-courses";
import styles from "../on-campus-courses.module.css";

export default function CurriculumSection() {
  return (
    <section className={styles.curriculumSection} id="campus-programs" aria-labelledby="curriculum-title">
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>Choose a learning path</p>
          <h2 id="curriculum-title">Explore course curricula</h2>
        </div>
        <p>Every program has its own outline. Open a course to see the topics and details for that path.</p>
      </div>
      <div className={styles.programGrid}>
        {campusPrograms.map((program, index) => (
          <article className={styles.programCard} key={program.href}>
            <div className={styles.programCardTop}>
              <span className={styles.programNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.programCategory}>{program.category}</span>
            </div>
            <h3>{program.title}</h3>
            <p>{program.summary}</p>
            <ul className={styles.topicTags} aria-label={`${program.title} topics`}>
              {program.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
            <Link className={styles.programLink} href={program.href}>View curriculum <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
