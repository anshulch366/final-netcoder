import Image from "next/image";
import { PageLink as Link } from "@/components/layout/PageTransition";
import type { CSSProperties } from "react";
import CourseProgress from "@/components/courses/CourseProgress";
import type { CoursePageData, CoursePageIcon } from "@/data/course-landing";
import styles from "./CourseLandingPage.module.css";

function CourseIcon({ name, className = "" }: { name: CoursePageIcon; className?: string }) {
  let mark;
  switch (name) {
    case "design":
      mark = <><path d="m12 3 8.5 4.5L17 17l-5 4-5-4-3.5-9.5L12 3Z" /><path d="m8 8 8 8M16.5 7.5l-9 9" /><circle cx="12" cy="12" r="2" /></>;
      break;
    case "web":
      mark = <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M9 13l-2 2 2 2M15 13l2 2-2 2" /></>;
      break;
    case "marketing":
      mark = <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 5-6" /><circle cx="19" cy="7" r="1.5" /><path d="M7 8h2M7 11h1" /></>;
      break;
    case "multimedia":
      mark = <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m10 8 6 4-6 4V8Z" /><path d="M6 2v2M18 2v2M6 20v2M18 20v2" /></>;
      break;
    default:
      mark = <><path d="M8 5 3 12l5 7M16 5l5 7-5 7M14 4l-4 16" /><circle cx="12" cy="12" r="9" /></>;
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {mark}
    </svg>
  );
}

function SectionTitle({ eyebrow, title, description, icon }: { eyebrow: string; title: string; description?: string; icon: CoursePageIcon }) {
  return (
    <div className={styles.sectionTitle}>
      <span className={styles.sectionIcon}><CourseIcon name={icon} /></span>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className={styles.sectionDescription}>{description}</p>}
      </div>
    </div>
  );
}

export default function CourseLandingPage({ course }: { course: CoursePageData }) {
  const themeStyle = {
    "--course-accent": course.accent,
    "--course-wash": course.wash,
  } as CSSProperties;
  const practice = course.modules.flatMap((module) =>
    module.lessons.filter((lesson) => lesson.exercise).map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      prompt: lesson.exercise!,
    })),
  );

  return (
    <main className={styles.page} style={themeStyle}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/courses">Courses</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{course.title}</span>
      </nav>

      <section className={styles.hero} aria-labelledby="course-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroCategory}><CourseIcon name={course.icon} />{course.category}</p>
            <h1 id="course-title">{course.title}</h1>
            <p className={styles.heroSubtitle}>{course.subtitle}</p>
            <p className={styles.heroDescription}>{course.description}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={course.tutorialLessons?.[0] ? `/courses/${course.slug}/lessons/${course.tutorialLessons[0].slug}` : `/dashboard/courses/${course.id}/enroll`}>
                {course.tutorialLessons ? "Start the first lesson" : "Enquire about this course"}
              </Link>
              <Link className={styles.heroTextLink} href="#curriculum">View curriculum <span aria-hidden="true">↓</span></Link>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Image src={course.image} alt={`${course.category} course workspace`} fill priority sizes="(max-width: 760px) 100vw, 48vw" />
            <div className={styles.artSignature}>
              <CourseIcon name={course.icon} />
              <span>{course.category}</span>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.factsWrap}>
        <dl className={styles.facts}>
          {course.stats.map((fact) => (
            <div className={styles.fact} key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div className={`${styles.fact} ${styles.priceFact}`}>
            <dt>Course fee</dt>
            <dd>{course.priceLabel}</dd>
          </div>
          <Link className={styles.factsLink} href="#curriculum">View course outline <span aria-hidden="true">↓</span></Link>
        </dl>
      </div>

      <div className={styles.content}>
        <section className={styles.overview} aria-labelledby="overview-heading">
          <div className={styles.overviewCopy}>
            <p className={styles.eyebrow}>COURSE OVERVIEW</p>
            <h2 id="overview-heading">A clear path through {course.category.toLowerCase()}.</h2>
            <p>{course.description}</p>
            {course.subtitle && <p className={styles.overviewSubtitle}>{course.subtitle}</p>}
          </div>
          <aside className={styles.courseDetails} aria-label="Course details">
            <div className={styles.detailsHeading}><span><CourseIcon name={course.icon} /></span><h3>Course details</h3></div>
            <dl>
              <div><dt>Duration</dt><dd>{course.durationLabel}</dd></div>
              {course.level && <div><dt>Level</dt><dd>{course.level}</dd></div>}
              {course.instructor && <div><dt>Instructor</dt><dd>{course.instructor}</dd></div>}
              <div><dt>Fee</dt><dd>{course.priceLabel}</dd></div>
            </dl>
            <Link className={styles.detailsLink} href={course.tutorialLessons?.[0] ? `/courses/${course.slug}/lessons/${course.tutorialLessons[0].slug}` : `/dashboard/courses/${course.id}/enroll`}>
              {course.tutorialLessons ? "Start learning" : "Enquire about this course"}<span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </section>

        <section className={styles.skillsSection} aria-labelledby="skills-heading">
          <SectionTitle
            eyebrow="SKILLS COVERED"
            title="What you’ll work on"
            description="Topics and skills listed for this course."
            icon={course.icon}
          />
          <ul className={styles.skillList} id="skills-heading">
            {course.skills.map((skill, index) => (
              <li key={skill}>
                <span className={styles.skillNumber}>{String(index + 1).padStart(2, "0")}</span>
                <CourseIcon name={course.icon} />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {course.instructor && (
          <section className={styles.instructorBand} aria-label="Course instructor">
            <div className={styles.instructorMark}><CourseIcon name={course.icon} /></div>
            <div><p className={styles.eyebrow}>COURSE INSTRUCTOR</p><h2>{course.instructor}</h2></div>
            <p>Instructor listed for this program.</p>
          </section>
        )}

        {course.tutorialLessons && <CourseProgress lessons={course.tutorialLessons} />}

        <section className={styles.curriculum} id="curriculum" aria-labelledby="curriculum-heading">
          <SectionTitle
            eyebrow="COURSE OUTLINE"
            title="Explore the curriculum"
            description="Review the modules and lessons included in this course."
            icon={course.icon}
          />
          <ol className={styles.moduleList} id="curriculum-heading">
            {course.modules.map((module, moduleIndex) => (
              <li className={styles.module} key={module.id}>
                <div className={styles.moduleHead}>
                  <span className={styles.moduleNumber}>{String(moduleIndex + 1).padStart(2, "0")}</span>
                  <div><h3>{module.title}</h3><p>{module.lessons.length} {module.lessons.length === 1 ? "lesson" : "lessons"}</p></div>
                  <CourseIcon name={course.icon} className={styles.moduleIcon} />
                </div>
                <ol className={styles.lessonList}>
                  {module.lessons.map((lesson, lessonIndex) => (
                    <li className={styles.lesson} key={lesson.id}>
                      <span className={styles.lessonIndex}>{String(lessonIndex + 1).padStart(2, "0")}</span>
                      <div className={styles.lessonCopy}>
                        {lesson.href ? <Link href={lesson.href}>{lesson.title}</Link> : <h4>{lesson.title}</h4>}
                        <p>{lesson.summary}</p>
                        {lesson.exercise && <p className={styles.exercise}><strong>Practice:</strong> {lesson.exercise}</p>}
                      </div>
                      <span className={styles.lessonDuration}>{lesson.duration}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </section>

        {practice.length > 0 && (
          <section className={styles.practiceSection} aria-labelledby="practice-heading">
            <SectionTitle
              eyebrow="PRACTICE"
              title="Practice as you learn"
              description="Exercise prompts included in the course lessons."
              icon={course.icon}
            />
            <ul className={styles.practiceList} id="practice-heading">
              {practice.map((item) => (
                <li key={item.id}><span><CourseIcon name={course.icon} /></span><div><h3>{item.title}</h3><p>{item.prompt}</p></div></li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.faq} aria-labelledby="faq-heading">
          <SectionTitle eyebrow="COURSE DETAILS" title="Questions about this course" description="Answers from the course information above." icon={course.icon} />
          <div className={styles.faqList} id="faq-heading">
            <details><summary>How long is the course?</summary><p>{course.durationLabel}</p></details>
            {course.level && <details><summary>What level is the course?</summary><p>{course.level}</p></details>}
            <details><summary>What topics does the course cover?</summary><p>{course.skills.join(", ")}.</p></details>
            <details><summary>How many modules are listed?</summary><p>{course.modules.length} {course.modules.length === 1 ? "module" : "modules"} are shown in the course outline.</p></details>
            {course.instructor && <details><summary>Who is the instructor?</summary><p>{course.instructor}</p></details>}
            <details><summary>What is the course fee?</summary><p>{course.priceLabel}</p></details>
          </div>
        </section>

        <section className={styles.finalCta} aria-labelledby="next-step-heading">
          <div><p className={styles.eyebrow}>YOUR NEXT STEP</p><h2 id="next-step-heading">Ready to explore {course.title}?</h2><p>Review the outline or continue to the course enquiry.</p></div>
          <Link className={styles.primaryButton} href={course.tutorialLessons?.[0] ? `/courses/${course.slug}/lessons/${course.tutorialLessons[0].slug}` : `/dashboard/courses/${course.id}/enroll`}>
            {course.tutorialLessons ? "Start the first lesson" : "Enquire about this course"}
          </Link>
        </section>
      </div>
    </main>
  );
}
