import Link from "next/link";
import styles from "./foundation-blog-cards.module.css";

const posts = [
  {
    category: "Web Dev",
    readTime: "6 min read",
    title: "Full Stack + AI Web Development Course: Fees, Salary & Career Roadmap",
    excerpt: "A complete guide to Full Stack + AI engineering in India—covering salary bands, core tech stack, live projects, and how Netcoder prepares freshers for hiring.",
    author: "Netcoder Editorial",
    image: "/images/course-art/web-development.webp",
    slug: "full-stack-ai-skills-first-tech-job",
  },
  {
    category: "SQL",
    readTime: "5 min read",
    title: "Data Analytics & SQL Career Guide: Projects, Salaries & Interview Prep",
    excerpt: "Turn raw tables into executive insights using SQL GROUP BY, JOINs, Python, and Power BI dashboards.",
    author: "Data Mentors Team",
    image: "/images/courses/sql.webp",
    slug: "first-sql-project-loan-register",
  },
  {
    category: "UI/UX",
    readTime: "6 min read",
    title: "UI/UX Design Courses, Career Scope & Portfolio Roadmap for 2026",
    excerpt: "Explore UI/UX designer salaries, Figma design system workflows, and how to build a recruiter-ready Behance & Dribbble portfolio.",
    author: "Design Studio",
    image: "/images/course-art/design-studio.webp",
    slug: "ui-ux-design-systems-figma-to-production",
  },
];

export default function FoundationBlogCards({
  heading = "Blogs & articles",
  description = "Ideas, career guides, and practical insights from our team.",
}: {
  heading?: string;
  description?: string;
}) {
  return (
    <section className={styles.section} aria-labelledby="foundation-blogs-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p>From the blog</p>
          <h2 id="foundation-blogs-heading">{heading}</h2>
          <span>{description}</span>
        </header>
        <div className={styles.grid}>
          {posts.map((post) => (
            <Link className={styles.card} href={`/blogs/${post.slug}`} key={post.slug}>
              <div className={styles.media}><img src={post.image} alt="" loading="lazy" /></div>
              <div className={styles.body}>
                <div className={styles.meta}><span>{post.category}</span><small>{post.readTime}</small></div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className={styles.footer}><span>{post.author}</span><strong>Read Article →</strong></div>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.exploreRow}>
          <Link className={styles.exploreLink} href="/blogs">Explore more articles <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
