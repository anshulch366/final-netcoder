import OnlineCourseLanding from "@/components/online-course/OnlineCourseLanding";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import { onlineCoursesData } from "@/components/online-course/online-course-data";

export const metadata = {
  title: "Online Digital Marketing Training Program in India",
  description:
    "Join Netcoder Technology’s Online Digital Marketing Course and learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, and performance marketing through live practical training.",
};

export default function CoursePage() {
  return <OnlineCourseLanding course={onlineCoursesData["digital-marketing-online"]} blogSection={<FoundationBlogCards />} />;
}
