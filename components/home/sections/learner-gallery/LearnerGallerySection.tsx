import LearnerGalleryCard from "./LearnerGalleryCard";
import { LEARNER_THUMBNAILS } from "./learner-gallery";
import styles from "./learner-gallery.module.css";

export default function LearnerGallerySection() {
  return (
    <section className={styles.section} aria-labelledby="learner-gallery-title" data-scroll-reveal>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrow}>Testimonials</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <h2 id="learner-gallery-title">Hear it From Our Learners</h2>
            <p>Moments from classroom learning, student projects, and achievements at Netcoder.</p>
          </div>
        </header>

        <div className={styles.grid}>
          {LEARNER_THUMBNAILS.map((thumbnail) => (
            <LearnerGalleryCard key={thumbnail.image} thumbnail={thumbnail} />
          ))}
        </div>
      </div>
    </section>
  );
}
