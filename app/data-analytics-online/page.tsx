import OnlineCourseLanding from "@/components/online-course/OnlineCourseLanding";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import { onlineCoursesData } from "@/components/online-course/online-course-data";

export const metadata = {
  title: "Online Data Analytics Course | Power BI & SQL Training",
  description:
    "Join Netcoder Technology’s Online Data Analytics Course and learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization through live online training and practical projects.",
};

export default function CoursePage() {
  return <OnlineCourseLanding course={onlineCoursesData["data-analytics-online"]} blogSection={<FoundationBlogCards />} />;
}
