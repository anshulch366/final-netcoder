import type { LearnerThumbnail } from "./learner-gallery";
import styles from "./learner-gallery.module.css";

export default function LearnerGalleryCard({ thumbnail }: { thumbnail: LearnerThumbnail }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumbnail}>
        <img src={thumbnail.image} alt={thumbnail.alt} loading="lazy" />
        <span className={styles.playButton} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.6c0-.8.9-1.3 1.6-.9l10.1 6.4a1.1 1.1 0 0 1 0 1.8L9.6 19.3c-.7.4-1.6-.1-1.6-.9V5.6Z" /></svg>
        </span>
        <span className={styles.name}>{thumbnail.title}</span>
      </div>
    </article>
  );
}
