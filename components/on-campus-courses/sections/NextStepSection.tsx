import Link from "next/link";
import styles from "../on-campus-courses.module.css";

export default function NextStepSection() {
  return (
    <section className={styles.nextStep} aria-labelledby="next-step-title">
      <div>
        <p className={styles.eyebrow}>Your next step</p>
        <h2 id="next-step-title">Need help choosing a course?</h2>
        <p>Talk with the Netcoder team about course topics, current batches, and fees.</p>
      </div>
      <Link href="/contact?course=on-campus-courses">Contact Netcoder <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
