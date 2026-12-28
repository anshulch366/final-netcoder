import type { Course, Topic } from "@/types/course";
import type { Lesson } from "@/types/lesson";
import { courses } from "@/data/courses";
import { lessonsFor } from "@/data/lessons";
import { lmsCourses, type LmsCourse } from "@/data/lms-courses";

export type CoursePageIcon = "design" | "web" | "programming" | "marketing" | "multimedia";

export type CoursePageLesson = {
  id: string;
  title: string;
  duration: string;
  summary: string;
  href?: string;
  exercise?: string;
};

export type CoursePageModule = {
  id: string;
  title: string;
  lessons: CoursePageLesson[];
};

export type CoursePageData = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level?: string;
  durationLabel: string;
  priceLabel: string;
  instructor?: string;
  image: string;
  accent: string;
  wash: string;
  icon: CoursePageIcon;
  stats: Array<{ label: string; value: string }>;
  skills: string[];
  modules: CoursePageModule[];
  tutorialLessons?: Lesson[];
};

const visualBySlug: Record<string, { accent: string; wash: string }> = {
  "graphic-design": { accent: "#3c4bc4", wash: "#d9e9f3" },
  "web-development": { accent: "#146a78", wash: "#c7ebe3" },
  "advanced-graphic-design": { accent: "#8e3f65", wash: "#f2d8e3" },
  "ui-ux-design-systems": { accent: "#5544b5", wash: "#e0dcf5" },
  "brand-logo-workshop": { accent: "#a5482e", wash: "#f3dfd4" },
  "fullstack-nextjs-lab": { accent: "#274c9a", wash: "#d8e4f7" },
  "javascript-interactive-dom": { accent: "#8e6415", wash: "#f1e6c7" },
  "think-in-python": { accent: "#286653", wash: "#d5eae0" },
  "ask-better-queries-sql": { accent: "#365b83", wash: "#d8e6f0" },
  "digital-marketing-growth": { accent: "#b4472d", wash: "#f5ddd4" },
  "seo-analytics-sprint": { accent: "#236c67", wash: "#d4e9e5" },
  "multimedia-video-editing": { accent: "#66509b", wash: "#e5def3" },
  "motion-graphics-essentials": { accent: "#96416d", wash: "#f1dbe7" },
  "dsa-problem-solving": { accent: "#315c9c", wash: "#dbe6f4" },
  "responsive-css-architecture": { accent: "#1d677b", wash: "#d2e9ed" },
  "packaging-print-production": { accent: "#8b5036", wash: "#eee0d5" },
  "social-media-creative-sprint": { accent: "#a34059", wash: "#f1dce1" },
  "audio-podcast-production": { accent: "#5e4b90", wash: "#e3dff1" },
  python: { accent: "#286653", wash: "#d5eae0" },
  javascript: { accent: "#8e6415", wash: "#f1e6c7" },
  sql: { accent: "#365b83", wash: "#d8e6f0" },
};

function pageIcon(category: string): CoursePageIcon {
  if (category === "Design") return "design";
  if (category === "Web Development") return "web";
  if (category === "Digital Marketing") return "marketing";
  if (category === "Multimedia") return "multimedia";
  return "programming";
}

function imageFor(icon: CoursePageIcon) {
  const images: Record<CoursePageIcon, string> = {
    design: "/images/course-art/design-studio.webp",
    web: "/images/course-art/web-development.webp",
    programming: "/images/course-art/programming.webp",
    marketing: "/images/course-art/digital-marketing.webp",
    multimedia: "/images/course-art/multimedia.webp",
  };
  return images[icon];
}

function visualFor(slug: string) {
  return visualBySlug[slug] ?? { accent: "#3c4bc4", wash: "#d9e9f3" };
}

function priceLabel(label: string) {
  return label.replace(/^â‚¹/, "₹");
}

function programPage(course: LmsCourse): CoursePageData {
  const icon = pageIcon(course.category);
  const visual = visualFor(course.slug);
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    subtitle: course.subtitle,
    description: course.description,
    category: course.category,
    level: course.level,
    durationLabel: course.durationLabel,
    priceLabel: priceLabel(course.priceLabel),
    instructor: course.instructor,
    image: imageFor(icon),
    ...visual,
    icon,
    stats: [
      { label: "Duration", value: course.durationLabel },
      { label: "Level", value: course.level },
      { label: "Modules", value: String(course.modules.length) },
    ],
    skills: course.skills,
    modules: course.modules.map((module) => ({
      id: module.id,
      title: module.title.replace(/^Module\s+\d+\s*Â·\s*/i, ""),
      lessons: module.lessons.map((lesson, index) => ({
        id: lesson.id,
        title: lesson.title.replace(/^Lesson\s+\d+\s*Â·\s*/i, ""),
        duration: lesson.duration,
        summary: lesson.summary,
        exercise: lesson.exercisePrompt,
      })),
    })),
  };
}

function tutorialPage(course: Course, slug: Topic): CoursePageData {
  const lessons = lessonsFor(slug);
  const minutes = lessons.reduce((total, lesson) => total + lesson.minutes, 0);
  const icon = pageIcon(course.language);
  const visual = visualFor(course.slug);
  return {
    id: course.slug,
    slug: course.slug,
    title: course.title,
    subtitle: `A free ${course.language} learning path`,
    description: course.description,
    category: course.language,
    durationLabel: `${minutes} min total`,
    priceLabel: "Free",
    image: imageFor(icon),
    ...visual,
    icon,
    stats: [
      { label: "Lessons", value: String(lessons.length) },
      { label: "Study time", value: `${minutes} min` },
      { label: "Access", value: "Free" },
    ],
    skills: lessons.map((lesson) => lesson.title),
    modules: [{
      id: `${course.slug}-lessons`,
      title: "Course lessons",
      lessons: lessons.map((lesson) => ({
        id: lesson.slug,
        title: lesson.title,
        duration: `${lesson.minutes} min`,
        summary: lesson.explanation,
        href: `/courses/${lesson.course}/lessons/${lesson.slug}`,
        exercise: lesson.exercise,
      })),
    }],
    tutorialLessons: lessons,
  };
}

export function coursePageData(slug: string): CoursePageData | undefined {
  const program = lmsCourses.find((course) => course.slug === slug);
  if (program) return programPage(program);

  const tutorial = courses.find((course) => course.slug === slug);
  if (tutorial) return tutorialPage(tutorial, tutorial.slug);

  return undefined;
}

export function coursePageSlugs() {
  return [
    ...lmsCourses.map((course) => course.slug),
    ...courses.map((course) => course.slug),
  ];
}
