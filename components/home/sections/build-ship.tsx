import styles from "@/app/home.module.css";
import Image from "next/image";

export default function BuildShipSection() {
  return (
    <section className={styles.showcaseSection} aria-labelledby="showcase-title">
      <div className={`${styles.container} ${styles.showcaseLayout}`}>
        <div className={styles.showcaseCopy} data-showcase-copy>
          <p className={styles.referenceHeroEyebrow}>Your next chapter starts here</p>
          <h2 id="showcase-title" className={styles.showcaseTitle}>Build.<br />Ship.<br />Get hired.</h2>
          <form action="/courses" method="get" className={styles.showcaseSearch}>
            <label className={styles.showcaseSrOnly} htmlFor="showcase-course-search">Find a course</label>
            <input id="showcase-course-search" name="q" type="search" placeholder="Find Your Passion" />
            <button type="submit">Go</button>
          </form>
        </div>

        <div className={styles.showcaseVisual} data-showcase-visual>
          <a href="/fullstack-web-development" className={`${styles.showcaseCard} ${styles.showcaseFeature}`}>
            <Image src="/images/academy/alumni-ananya.webp" alt="Netcoder learner building a full stack project" fill sizes="(max-width: 700px) 68vw, 32vw" />
            <span className={styles.showcaseShade} />
            <span className={styles.showcaseFeatureCopy}><strong>Full Stack Development</strong><small>120+ lessons</small></span>
          </a>
          <a href="/data-science-online" className={`${styles.showcaseCard} ${styles.showcaseNarrow} ${styles.showcaseWriting}`}>
            <Image src="/images/academy/mentor-sandeep.webp" alt="Mentor guiding a data science learner" fill sizes="(max-width: 700px) 15vw, 9vw" />
            <span className={styles.showcaseShade} /><span className={styles.showcaseVertical}>Data Science</span>
          </a>
          <a href="/graphic-and-web-designing" className={`${styles.showcaseCard} ${styles.showcaseNarrow} ${styles.showcaseBusiness}`}>
            <Image src="/images/academy/mentor-pallavi.webp" alt="Design mentor reviewing a learner's portfolio" fill sizes="(max-width: 700px) 15vw, 9vw" />
            <span className={styles.showcaseShade} /><span className={styles.showcaseVertical}>UI/UX Design</span>
          </a>
          <p className={styles.showcaseCaption}>Mentor-led classes, live projects, and lifetime access to <strong>recorded sessions.</strong></p>
        </div>
      </div>
    </section>
  );
}
