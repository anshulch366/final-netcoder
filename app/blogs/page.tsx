import styles from "./blogs.module.css";
import { pageMetadata } from "@/app/site-metadata";
import BlogsClient from "./BlogsClient";

export const metadata = pageMetadata(
  "/blogs",
  "Blogs & Articles",
  "Read the latest coding tutorials, placement insights, and project notes from Netcoder Technology.",
);

export default function BlogsPage() {
  return (
    <div className={`${styles.blog} ${styles.editorialShell}`}>
      <section className={styles.editorialHero}>
        <h1 className={styles.editorialDisplay}>
          <span>IDEAS</span>{" "}
          <span className={styles.editorialOutline}>THAT</span>{" "}
          <span className={styles.editorialAccentWrap}>
            INSPIRE
            <svg
              className={styles.editorialArrowAccent}
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 26L26 10M26 10H13M26 10V23"
                stroke="#ff5532"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h1>
        <p className={styles.editorialSubtitle}>
          Practical tutorials, career roadmaps, design insights, and real project notes from Netcoder mentors.
        </p>
      </section>
      <BlogsClient />
    </div>
  );
}
