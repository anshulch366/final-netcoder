import Image from "next/image";
import Link from "next/link";
import styles from "../on-campus-courses.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="campus-hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.heroEyebrow}><span /> Dharamshala · On-campus learning</p>
        <h1 id="campus-hero-title">Build your next skill, <em>here.</em></h1>
        <p className={styles.heroDescription}>
          Explore design, development, marketing, data, and cybersecurity programs. Open a course to review its topics and ask us about current batches.
        </p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href="#campus-programs">Explore courses <span aria-hidden="true">↓</span></Link>
          <Link className={styles.secondaryButton} href="/contact?course=on-campus-courses">Ask about a batch</Link>
        </div>
        <div className={styles.heroMeta}>
          <span>In person</span><i aria-hidden="true" /><span>Dari, Dharamshala</span><i aria-hidden="true" /><span>Course-specific curricula</span>
        </div>
      </div>
      <div className={styles.heroVisual}>
        <Image
          src="/site-assets/images/netcoder classroom.webp"
          alt="Learners working together in a Netcoder classroom"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 48vw"
        />
        <div className={styles.visualLabel}><span>NETCODER</span><strong>Learn by making.</strong></div>
        <div className={styles.visualIndex} aria-hidden="true">01 / CAMPUS</div>
      </div>
    </section>
  );
}
