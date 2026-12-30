import CourseLanding from "@/components/course/CourseLanding";
import type { OnlineCourseData } from "./online-course-data";

export default function OnlineCourseLanding({ course }: { course: OnlineCourseData }) {
  const title = `${course.heroTitleTop} ${course.heroTitleAccent}`.replace(/\s+/g, " ").trim();
  const topics = course.milestones.map((milestone) => ({
    title: milestone.label,
    detail: milestone.description,
  }));
  const roadmapSteps = course.roadmap.map((step) => ({
    title: step.titleMain,
    accent: step.titleAccent,
    detail: step.description,
  }));

  return (
    <CourseLanding
      title={title}
      description={course.heroDescription}
      image={course.heroImage}
      imageAlt={course.heroImageAlt}
      topics={topics}
      faqs={course.faqs}
      slug={course.slug}
      roadmapEyebrow="YOUR LEARNING JOURNEY"
      roadmapTitle={`Your ${title.toLowerCase()} roadmap`}
      roadmapSteps={roadmapSteps}
    />
  );
}
