import OnlineCourseLanding from "@/components/online-course/OnlineCourseLanding";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import { onlineCoursesData } from "@/components/online-course/online-course-data";

export const metadata = {
  title: "Online Full Stack & Native App Development Course in India",
  description:
    "Join Netcoder Technology’s Online Full Stack & Native App Development course and learn web development, mobile app development, frontend & backend technologies, APIs, databases, and native app development through live online training.",
};

export default function CoursePage() {
  const course = onlineCoursesData["web-app-online"];

  return (
    <OnlineCourseLanding
      course={course}
      blogSection={<FoundationBlogCards heading={course.blogHeading} description={course.blogDescription} />}
    />
  );
}
