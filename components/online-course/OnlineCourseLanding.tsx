"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import FaqItem from "@/components/course/FaqItem";
import GraphicRoadmap from "@/components/course/GraphicRoadmap";
import type { OnlineCourseData } from "./online-course-data";
import campusStyles from "@/app/foundation-graphic/page.module.css";
import styles from "./online-course.module.css";

export default function OnlineCourseLanding({
  course,
  blogSection,
}: {
  course: OnlineCourseData;
  blogSection: ReactNode;
}) {
  const [openMilestone, setOpenMilestone] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className={styles.page} data-online-course="">
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroVisualWrap}>
            <div className={styles.heroVisual}>
              <img className={styles.heroImage} src={course.heroImage} alt={course.heroImageAlt} />
            </div>
            <div className={`${styles.floatPill} ${styles.floatPillTop}`}>
              <span className={styles.floatPillIcon}>LIVE</span>
              Live mentor-led classes
            </div>
            <div className={`${styles.floatPill} ${styles.floatPillBottom}`}>
              <span className={styles.floatPillIcon}>+</span>
              Placement assistance
            </div>
          </div>

          <div className={styles.heroContent}>
            <h1>
              {course.heroTitleTop}
              <span>{course.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroDesc}>{course.heroDescription}</p>
            <ul className={styles.heroBullets}>
              {course.heroBullets.map((bullet) => (
                <li key={bullet}>
                  <span className={styles.checkBadge}>✓</span>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className={styles.heroActions}>
              <Link className={styles.btnPrimary} href={`/contact?course=${course.slug}`}>Get Started ↗</Link>
              <a
                className={`${styles.btnSecondary} ${styles.advisorButton}`}
                href={`https://wa.me/919816732055?text=${encodeURIComponent(`Hi, I'm interested in the ${course.heroTitleTop} course.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Talk to Advisor
              </a>
            </div>
            <div className={styles.trustRow}>
              <span className={styles.trustItem}><span className={styles.trustStar}>★</span>4.9 Learner Rating</span>
              <span className={styles.trustItem}>Live &amp; interactive</span>
              <span className={styles.trustItem}>Certificate included</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.highlightsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2><span className={styles.accentText}>{course.highlightsPrefix}</span> Highlights</h2>
            <p>{course.highlightsSubtitle}</p>
          </div>
          <div className={styles.highlightsGrid}>
            {course.highlights.map((highlight) => (
              <article className={styles.highlightCard} key={highlight.title}>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
                <ul className={styles.highlightPoints}>
                  {highlight.points.map((point) => (
                    <li key={point}><span className={styles.miniCheck}>✓</span>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.bannerSection}>
        <div className={styles.container}>
          <div className={styles.bannerCard}>
            <div className={styles.bannerMedia}>
              <img src={course.bannerImage} alt={course.bannerImageAlt} />
            </div>
            <div className={styles.bannerBody}>
              <span className={styles.bannerEyebrow}>Online mentorship</span>
              <h2>{course.bannerTitle}</h2>
              <p>{course.bannerDescription}</p>
              <Link className={styles.bannerBtn} href={`/contact?course=${course.slug}`}>{course.bannerCtaLabel} ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <GraphicRoadmap
        eyebrow="YOUR LEARNING JOURNEY"
        title={course.roadmapTitle ?? `Your ${course.curriculumPrefix.toLowerCase()} roadmap`}
        steps={course.roadmap.map((step) => ({
          title: step.titleMain,
          accent: step.titleAccent,
          detail: step.description,
        }))}
      />

      <section className={styles.curriculumSection} id="course-outline">
        <div className={styles.container}>
          <div className={`${styles.sectionHeaderCenter} ${styles.curriculumHeader}`}>
            <h2>{course.curriculumPrefix}<span className={styles.accentText}>Course Curriculum</span></h2>
            <p>{course.curriculumSubtitle}</p>
          </div>

          <div className={styles.statsBar}>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}><span>Duration</span><strong>{course.stats.duration}</strong></div>
              <div className={styles.statItem}><span>Mode</span><strong>{course.stats.mode}</strong></div>
              <div className={styles.statItem}><span>Live sessions</span><strong>{course.stats.liveSessions}</strong></div>
              <div className={styles.statItem}><span>Projects</span><strong>{course.stats.projects}</strong></div>
              <div className={styles.statItem}><span>Placement support</span><strong>Included</strong></div>
            </div>
          </div>

          <div className={styles.milestonesList}>
            {course.milestones.map((milestone, index) => {
              const open = openMilestone === index;
              const detailsId = `${course.slug}-milestone-${index + 1}-details`;
              return (
                <article className={`${styles.milestoneCard} ${open ? styles.milestoneCardOpen : ""}`} key={milestone.label}>
                  <button
                    className={styles.milestoneTrigger}
                    type="button"
                    aria-expanded={open}
                    aria-controls={detailsId}
                    onClick={() => setOpenMilestone(open ? -1 : index)}
                  >
                    <span className={styles.milestoneHeaderInfo}>
                      <span className={styles.milestoneTitleRow}>
                        <h3>{milestone.label}</h3>
                        <span className={styles.durationChip}>{milestone.duration}</span>
                      </span>
                      <span className={styles.milestoneMeta}>{milestone.meta}</span>
                      <span className={styles.milestoneSummary}>{milestone.description}</span>
                    </span>
                    <span className={`${styles.toggleCircle} ${open ? styles.toggleCircleOpen : ""}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                  {milestone.screenshot ? (
                    <div
                      id={detailsId}
                      className={`${styles.milestoneScreenshotPanel} ${open ? styles.milestoneScreenshotPanelOpen : ""}`}
                      aria-hidden={!open}
                    >
                      <div className={styles.milestoneScreenshotInner}>
                        <img
                          className={styles.milestoneScreenshot}
                          src={milestone.screenshot}
                          alt={`Weekly curriculum for ${milestone.label} ${milestone.duration}`}
                        />
                      </div>
                    </div>
                  ) : milestone.weeks ? (
                    <div
                      id={detailsId}
                      className={`${styles.milestoneScreenshotPanel} ${open ? styles.milestoneScreenshotPanelOpen : ""}`}
                      aria-hidden={!open}
                    >
                      <div className={styles.milestoneScreenshotInner}>
                        <div className={styles.milestoneWeeksGrid}>
                          {milestone.weeks.map((week) => (
                            <article className={styles.milestoneWeekCard} key={week.label}>
                              <span className={styles.milestoneWeekBadge}>{week.label}</span>
                              <h4>
                                {week.titleMain} <span>{week.titleAccent}</span>
                              </h4>
                              <ul>
                                {week.topics.map((topic) => <li key={topic}>{topic}</li>)}
                              </ul>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div id={detailsId} className={`${styles.collapseWrap} ${open ? styles.collapseWrapOpen : ""}`}>
                      <div className={styles.collapseInner}>
                        <div className={styles.milestoneBody}>
                          <ul className={styles.milestoneTopics}>
                            {milestone.topics.map((topic) => (
                              <li key={topic}><span className={styles.milestoneDot} />{topic}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.tracksSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2>Choose Your <span className={styles.accentText}>Learning Track</span></h2>
            <p>Select the level of mentorship and career support that matches your goals.</p>
          </div>
          <div className={styles.tracksGrid}>
            {[course.tracks.growth, course.tracks.career].map((track, index) => (
              <article className={`${styles.trackCard} ${index === 1 ? styles.trackCardFeatured : ""}`} key={track.name}>
                {index === 1 && <span className={styles.popularBadge}>Popular</span>}
                <h3>{track.name}</h3>
                <p className={styles.trackSub}>{track.subtitle}</p>
                <div className={styles.priceBlock}>
                  <div className={styles.trackOriginal}>{track.originalPrice}</div>
                  <div className={styles.trackPrice}>{track.price}</div>
                  <div className={styles.trackTax}>{track.taxNote}</div>
                </div>
                <ul className={styles.trackFeatures}>
                  {track.features.map((feature) => (
                    <li key={feature}><span className={styles.checkBadge}>✓</span>{feature}</li>
                  ))}
                </ul>
                <Link className={`${styles.btnPrimary} ${styles.trackCta}`} href={`/contact?course=${course.slug}`}>Enquire Now</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.compareSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2>{course.comparisonHeadingPrefix ?? "Choose Your"} <span className={styles.accentText}>{course.comparisonHeadingAccent ?? "Track"}</span></h2>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr><th>{course.comparisonFeatureHeading ?? "Features"}</th><th>{course.tracks.growth.name}</th><th>{course.tracks.career.name}</th></tr>
              </thead>
              <tbody>
                {course.comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.growth}</td>
                    <td>{row.career}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`${campusStyles.page} ${campusStyles.faq} ${styles.onlineFaq}`} aria-labelledby="online-course-faq-heading">
        <div>
          <p className={campusStyles.eyebrow}>03 / GOOD TO KNOW</p>
          <h2 id="online-course-faq-heading">{course.faqHeading ?? "Questions? Let’s answer them."}</h2>
          <p className={`${campusStyles.faqDescription} ${styles.onlineFaqDescription}`}>
            {course.faqDescription ?? "Find quick answers to common questions about this course."}
          </p>
        </div>
        <div className={campusStyles.faqList}>
          {course.faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              open={openFaq === index}
              onToggle={() => setOpenFaq((current) => current === index ? null : index)}
            />
          ))}
        </div>
      </section>

      {blogSection}
    </main>
  );
}
