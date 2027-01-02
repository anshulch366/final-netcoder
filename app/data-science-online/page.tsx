import OnlineCourseLanding from "@/components/online-course/OnlineCourseLanding";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import { onlineCoursesData } from "@/components/online-course/online-course-data";

export const metadata = {
  title: "Online Data Science & AI Course | Live Classes | Netcoder",
  description:
    "Join Netcoder Technology’s Online Data Science, Machine Learning & AI Course and learn Python, AI, machine learning, Power BI, SQL, and analytics through live practical training and real-world projects.",
};

export default function CoursePage() {
  return <OnlineCourseLanding course={onlineCoursesData["data-science-online"]} blogSection={<FoundationBlogCards />} />;
}
