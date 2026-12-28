"use client";

import { useState } from "react";
import Link from "next/link";
import CourseSubwayRoadmap from "@/components/course/CourseSubwayRoadmap";
import type { OnlineCourseData, OnlineHighlight } from "./online-course-data";
import styles from "./online-course.module.css";

const latestBlogs = [
  {
    category: "Web Dev",
    title: "Full Stack + AI Web Development Course: Fees, Salary & Career Roadmap",
    excerpt: "A complete guide to Full Stack + AI engineering in India—covering salary bands, core tech stack, live projects, and career preparation.",
    image: "/images/course-art/web-development.webp",
    slug: "full-stack-ai-skills-first-tech-job",
  },
  {
    category: "Data & SQL",
    title: "Data Analytics & SQL Career Guide: Projects, Salaries & Interview Prep",
    excerpt: "Turn raw tables into executive insights using SQL GROUP BY, JOINs, Python, and Power BI dashboards.",
    image: "/images/courses/sql.webp",
    slug: "first-sql-project-loan-register",
  },
  {
    category: "UI/UX",
    title: "UI/UX Design Courses, Career Scope & Portfolio Roadmap for 2026",
    excerpt: "Explore UI/UX designer salaries, Figma design system workflows, and how to build a recruiter-ready portfolio.",
    image: "/images/course-art/design-studio.webp",
    slug: "ui-ux-design-systems-figma-to-production",
  },
];

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4 6.5 11.7 13 4.8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HighlightIcon({ type }: { type: OnlineHighlight["icon"] }) {
  if (type === "cohort") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M16 11a4 4 0 1 0-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="2" />
        <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "projects") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="m8 11 2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function renderStatusCell(value: string) {
  const lower = value.toLowerCase();
  if (lower === "included" || lower === "available") {
    return (
      <span className={styles.statusYes}>
        <CheckIcon /> {value}
      </span>
    );
  }
  if (lower === "not included" || lower === "not applicable") {
    return <span className={styles.statusNo}>{value}</span>;
  }
  return value;
}

export default function OnlineCourseLanding({ course }: { course: OnlineCourseData }) {
  const [openMilestone, setOpenMilestone] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <main className={styles.page}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroVisualWrap}>
            <div className={styles.heroVisual}>
              <img
                className={styles.heroImage}
                src={course.heroImage}
                alt={course.heroImageAlt}
                width={520}
                height={420}
              />
            </div>
            <div className={`${styles.floatPill} ${styles.floatPillTop}`}>
              <span className={styles.floatPillIcon} aria-hidden="true">●</span>
              <span>Live Interactive Cohort</span>
            </div>
            <div className={`${styles.floatPill} ${styles.floatPillBottom}`}>
              <span className={styles.floatPillIcon} aria-hidden="true">
                <CheckIcon />
              </span>
              <span>{course.stats.projects} Real-World Projects</span>
            </div>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Online Mentorship Program
            </span>
            <h1>
              {course.heroTitleTop}
              <span>{course.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroDesc}>{course.heroDescription}</p>
            <ul className={styles.heroBullets}>
              {course.heroBullets.map((item) => (
                <li key={item}>
                  <span className={styles.checkBadge}><CheckIcon /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={styles.heroActions}>
              <Link className={styles.btnPrimary} href={`/contact?course=${course.slug}`}>
                Get Started <ArrowRightIcon />
              </Link>
              <Link className={styles.btnSecondary} href={`/contact?course=${course.slug}&intent=mentor`}>
                Talk To Mentor
              </Link>
            </div>
            <div className={styles.trustRow}>
              <span className={styles.trustItem}>
                <span className={styles.trustStar} aria-hidden="true">★</span>
                4.9/5 Learner Rating
              </span>
              <span className={styles.trustItem}>• {course.stats.liveSessions} Live Mentorship</span>
              <span className={styles.trustItem}>• Certificate &amp; Career Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Highlights Section */}
      <section className={styles.highlightsSection}>
        <div className={styles.container}>
          <header className={styles.sectionHeaderLeft}>
            <span className={styles.eyebrow}>Why This Program</span>
            <h2>
              {course.highlightsPrefix}{" "}
              <span className={styles.accentText}>Highlights</span>
            </h2>
            <p>{course.highlightsSubtitle}</p>
          </header>
          <div className={styles.highlightsGrid}>
            {course.highlights.map((item, idx) => (
              <article className={styles.highlightCard} key={item.title}>
                <div className={styles.highlightTopRow}>
                  <span className={styles.highlightIcon}>
                    <HighlightIcon type={item.icon} />
                  </span>
                  <span className={styles.highlightIndex}>0{idx + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className={styles.highlightPoints}>
                  {item.points.map((pt) => (
                    <li key={pt}>
                      <span className={styles.miniCheck} aria-hidden="true">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Orange CTA Banner */}
      <section className={styles.bannerSection}>
        <div className={styles.container}>
          <div className={styles.bannerCard}>
            <div className={styles.bannerMedia}>
              <img src={course.bannerImage} alt={course.bannerImageAlt} loading="lazy" />
            </div>
            <div className={styles.bannerBody}>
              <span className={styles.bannerEyebrow}>Start Your Journey</span>
              <h2>{course.bannerTitle}</h2>
              <p>{course.bannerDescription}</p>
              <Link className={styles.bannerBtn} href={`/contact?course=${course.slug}`}>
                {course.bannerCtaLabel} <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Subway-Map Training Roadmap */}
      <CourseSubwayRoadmap slug={course.slug} />

      {/* 5. Course Curriculum & Expandable Milestones */}
      <section className={styles.curriculumSection} id="course-curriculum">
        <div className={styles.container}>
          <header className={styles.sectionHeaderLeft}>
            <span className={styles.eyebrow}>Syllabus Overview</span>
            <h2>
              {course.curriculumPrefix}{" "}
              <span className={styles.accentText}>Course Curriculum</span>
            </h2>
            <p>{course.curriculumSubtitle}</p>
          </header>

          <div className={styles.statsBar}>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span>Duration</span>
                <strong>{course.stats.duration}</strong>
              </div>
              <div className={styles.statItem}>
                <span>Mode</span>
                <strong>{course.stats.mode}</strong>
              </div>
              <div className={styles.statItem}>
                <span>Live Sessions</span>
                <strong>{course.stats.liveSessions}</strong>
              </div>
              <div className={styles.statItem}>
                <span>Projects</span>
                <strong>{course.stats.projects}</strong>
              </div>
            </div>
            <span className={styles.supportPill}>
              <CheckIcon /> {course.stats.supportNote}
            </span>
          </div>

          <div className={styles.milestonesList}>
            {course.milestones.map((ms, index) => {
              const isOpen = openMilestone === index;
              return (
                <article
                  key={ms.label + index}
                  className={`${styles.milestoneCard} ${isOpen ? styles.milestoneCardOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.milestoneTrigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenMilestone(isOpen ? -1 : index)}
                  >
                    <div className={styles.milestoneHeaderInfo}>
                      <div className={styles.milestoneTitleRow}>
                        <h3>{ms.label.replace(" – Duration:", "")}</h3>
                        <span className={styles.durationChip}>{ms.duration}</span>
                      </div>
                      <p className={styles.milestoneMeta}>{ms.meta}</p>
                      <p className={styles.milestoneSummary}>{ms.description}</p>
                    </div>
                    <span className={styles.toggleCircle} aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className={`${styles.collapseWrap} ${isOpen ? styles.collapseWrapOpen : ""}`}>
                    <div className={styles.collapseInner}>
                      <div className={styles.milestoneBody}>
                        <ul className={styles.milestoneTopics}>
                          {ms.topics.map((topic) => (
                            <li key={topic}>
                              <span className={styles.milestoneDot} aria-hidden="true" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Choose Your Learning Track (Pricing Cards) */}
      <section className={styles.tracksSection} id="learning-tracks">
        <div className={styles.container}>
          <header className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrow}>Flexible Plans</span>
            <h2>
              Choose Your <span className={styles.accentText}>Learning Track</span>
            </h2>
            <p>Select the mentorship track that best matches your career goals and learning pace.</p>
          </header>
          <div className={styles.tracksGrid}>
            {[course.tracks.growth, course.tracks.career].map((track, idx) => (
              <article
                key={track.name}
                className={`${styles.trackCard} ${idx === 1 ? styles.trackCardFeatured : ""}`}
              >
                {idx === 1 && <span className={styles.popularBadge}>Most Popular</span>}
                <h3>{track.name}</h3>
                <p className={styles.trackSub}>{track.subtitle}</p>
                <div className={styles.priceBlock}>
                  <div className={styles.trackOriginal}>{track.originalPrice}</div>
                  <div className={styles.trackPrice}>{track.price}</div>
                  <div className={styles.trackTax}>{track.taxNote}</div>
                </div>
                <ul className={styles.trackFeatures}>
                  {track.features.map((feat) => (
                    <li key={feat}>
                      <span className={styles.checkBadge}><CheckIcon /></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  className={`${idx === 1 ? styles.btnPrimary : styles.btnSecondary} ${styles.trackCta}`}
                  href={`/contact?course=${course.slug}&track=${idx === 1 ? "career" : "growth"}`}
                >
                  Choose {track.name} <ArrowRightIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Choose Your Learning Track (Comparison Table) */}
      <section className={styles.compareSection}>
        <div className={styles.container}>
          <header className={styles.sectionHeaderCenter}>
            <h2>
              Compare <span className={styles.accentText}>Track Features</span>
            </h2>
          </header>
          <div className={styles.tableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th>Program Features</th>
                  <th>Growth Track</th>
                  <th>Career Track</th>
                </tr>
              </thead>
              <tbody>
                {course.comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{renderStatusCell(row.growth)}</td>
                    <td>{renderStatusCell(row.career)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions (Split Layout) */}
      {course.faqs.length > 0 && (
        <section className={styles.faqSection} id="faqs">
          <div className={`${styles.container} ${styles.faqGrid}`}>
            <aside className={styles.faqAside}>
              <span className={styles.eyebrow}>Got Questions?</span>
              <h2>
                Frequently Asked <span className={styles.accentText}>Questions</span>
              </h2>
              <p>Quick answers to the most common questions about this online program, curriculum, and career support.</p>
              <div className={styles.faqHelpCard}>
                <h3>Still unsure which track fits you?</h3>
                <p>Schedule a quick call with our academic mentor to walk through the syllabus and upcoming batch timings.</p>
                <Link className={styles.btnPrimary} href={`/contact?course=${course.slug}&intent=mentor`}>
                  Talk To Mentor <ArrowRightIcon />
                </Link>
              </div>
            </aside>

            <div className={styles.faqList}>
              {course.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
                  >
                    <button
                      type="button"
                      className={styles.faqBtn}
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span>{faq.question}</span>
                      <span className={styles.faqSymbol} aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div className={`${styles.collapseWrap} ${isOpen ? styles.collapseWrapOpen : ""}`}>
                      <div className={styles.collapseInner}>
                        <div className={styles.faqAnswer}>
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Latest Blogs */}
      <section className={styles.blogsSection}>
        <div className={styles.container}>
          <div className={styles.blogsHeaderRow}>
            <header className={styles.sectionHeaderLeft}>
              <span className={styles.eyebrow}>Resources &amp; Insights</span>
              <h2>
                Latest <span className={styles.accentText}>Blogs</span>
              </h2>
              <p>Explore career guides, project tutorials, and industry insights from our mentors.</p>
            </header>
            <Link className={styles.btnSecondary} href="/blogs">
              View All Blogs <ArrowRightIcon />
            </Link>
          </div>

          <div className={styles.blogsGrid}>
            {latestBlogs.map((post) => (
              <Link className={styles.blogCard} href={`/blogs/${post.slug}`} key={post.slug}>
                <div className={styles.blogMedia}>
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className={styles.blogTag}>{post.category}</span>
                </div>
                <div className={styles.blogBody}>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className={styles.blogReadMore}>
                    Read Article <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
