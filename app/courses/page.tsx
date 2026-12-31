import Link from "next/link";
import { PageLink } from "@/components/layout/PageTransition";
import { learningLanguages } from "@/data/learning-resources";
import { courses } from "@/data/courses";
import { getCourseTotalClasses, lmsCourses } from "@/data/lms-courses";
import ProgramCatalog, { type CatalogProgramSummary } from "@/components/courses/ProgramCatalog";
import CourseCatalog from "@/components/courses/CourseCatalog";
import SubjectLogo from "@/components/courses/SubjectLogo";
import styles from "./catalog.module.css";

import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/courses",
  "Career Courses, Industrial Training and Interactive Coding Subjects",
  "Browse Netcoder’s structured coding, design, and digital marketing courses alongside interactive HTML, CSS, Python, JavaScript, and SQL tutorials.",
);

const programSummaries: CatalogProgramSummary[] = lmsCourses.map((course) => ({
  id: course.id,
  title: course.title,
  subtitle: course.subtitle,
  description: course.description,
  category: course.category,
  level: course.level,
  durationLabel: course.durationLabel,
  durationHours: course.durationHours,
  totalClasses: getCourseTotalClasses(course),
  priceLabel: course.priceLabel,
  priceType: course.priceType,
  banner: course.banner,
  instructor: course.instructor,
  moduleTitles: course.modules.map((m) => m.title),
  skills: course.skills,
}));

const learningWorkflow = [
  {
    step: "STEP 01",
    title: "Select a Program",
    detail: "Compare tracks, total classes, and module breakdown across career programs.",
  },
  {
    step: "STEP 02",
    title: "Learn With Mentors",
    detail: "Join classroom sessions in Dharamshala or live online batches with direct review.",
  },
  {
    step: "STEP 03",
    title: "Practice in Free Labs",
    detail: "Test concepts immediately using interactive coding examples and topic quizzes below.",
  },
  {
    step: "STEP 04",
    title: "Track & Certify",
    detail: "Log classes attended in the Student LMS to unlock your verified Netcoder certificate.",
  },
];

export default function CoursesPage() {
  const subjects = learningLanguages.map(({ id, label, category, description, lessons }) => ({
    id,
    label,
    category,
    description,
    topics: lessons.map((lesson) => lesson.title),
    project: courses.find((course) => course.slug === id)?.title,
  }));
  const first = learningLanguages[0];
  const firstLesson = first.lessons[0];
  const lessonCount = subjects.reduce((sum, subject) => sum + subject.topics.length, 0);

  return (
    <div className={styles.catalogPage}>
      <nav aria-label="Breadcrumb" className={styles.trail}>
        <PageLink href="/">Home</PageLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Courses</span>
      </nav>

      <section className={styles.hero}>
        <div>
          <span className={styles.heroEyebrow}>NETCODER COURSE CATALOG</span>
          <h1>
            Explore <span>Structured Courses</span> &amp; Live Coding Labs.
          </h1>
          <p>
            Choose from {programSummaries.length} mentor-led career &amp; LMS training programs or explore{" "}
            {subjects.length} interactive coding subjects and {lessonCount} hands-on lessons.
          </p>
          <div className={styles.heroQuickStats}>
            <span>{programSummaries.length} Career Programs</span>
            <span>{subjects.length} Coding Subjects</span>
            <span>{lessonCount} Practice Lessons</span>
          </div>
        </div>

        <div className={styles.feature}>
          <span className={styles.featureLabel}>
            <SubjectLogo subject={first.id} />
            Quick Start &middot; {first.label}
          </span>
          <strong>{firstLesson.title}</strong>
          <code>{firstLesson.example.split("\n")[0]}</code>
          <div className={styles.featureActions}>
            <PageLink
              className={styles.start}
              href={{ pathname: "/resources", query: { subject: first.id } }}
            >
              Start Free Lesson
            </PageLink>
            <Link className={styles.libraryLink} href="/login?next=/dashboard/explore">
              Open Student LMS &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.workflowStrip} aria-label="How Netcoder courses work">
        {learningWorkflow.map((item) => (
          <div key={item.step} className={styles.workflowCard}>
            <span>{item.step}</span>
            <strong>{item.title}</strong>
            <p>{item.detail}</p>
          </div>
        ))}
      </section>

      <ProgramCatalog programs={programSummaries} />

      <CourseCatalog subjects={subjects} />

      <section className={styles.catalogFooterCta} aria-labelledby="catalog-cta-heading">
        <div>
          <h2 id="catalog-cta-heading">Not Sure Which Course Fits Your Background?</h2>
          <p>
            Open the Student LMS to select courses interactively or explore on-campus courses in Dharamshala.
          </p>
        </div>
        <div className={styles.featureActions}>
          <Link href="/login?next=/dashboard/explore" className={styles.ctaWhiteBtn}>
            Select Courses in LMS &rarr;
          </Link>
          <PageLink href="/on-campus-courses" className={styles.ctaOutlineBtn}>
            On-Campus Courses
          </PageLink>
        </div>
      </section>
    </div>
  );
}
