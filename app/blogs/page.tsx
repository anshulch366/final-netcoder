import { PageLink as Link } from "@/components/layout/PageTransition";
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
    <div className={styles.blog}>
      <nav aria-label="Breadcrumb" className={styles.trail}>
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Blogs</span>
      </nav>
      <div className={styles.masthead}>
        <h1>Blogs <span>&amp; articles.</span></h1>
        <a className={styles.archive} href="https://www.netcoder.in/blog">Netcoder blog archive <span aria-hidden="true">↗</span></a>
      </div>
      <BlogsClient />
    </div>
  );
}
