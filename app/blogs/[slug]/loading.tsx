import styles from "../blogs.module.css";

export default function BlogDetailLoading() {
  return (
    <div className={`${styles.blog} ${styles.editorialShell}`}>
      <div className={styles.uArticleWrap} aria-busy="true" aria-label="Loading article">
        <div className={`${styles.skelLine} ${styles.skelBreadcrumb}`} />

        <div className={styles.uHeader}>
          <div className={`${styles.skelLine} ${styles.skelCategory}`} />
          <div className={`${styles.skelLine} ${styles.skelTitle}`} />
          <div className={`${styles.skelLine} ${styles.skelTitleShort}`} />
          <div className={`${styles.skelLine} ${styles.skelSubtitle}`} />
          <div className={styles.skelAuthorRow}>
            <div className={styles.skelAvatar} />
            <div className={styles.skelAuthorMeta}>
              <div className={`${styles.skelLine} ${styles.skelName}`} />
              <div className={`${styles.skelLine} ${styles.skelDate}`} />
            </div>
          </div>
        </div>

        <div className={styles.skelHeroImg} />

        <div className={styles.uBodyGrid}>
          <div className={styles.skelArticleBody}>
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelMid}`} />
            <div className={`${styles.skelLine} ${styles.skelHeading}`} />
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelShort}`} />
          </div>

          <div className={styles.skelCard} />
        </div>
      </div>
    </div>
  );
}
