import OnlineCourseLanding from "@/components/online-course/OnlineCourseLanding";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import { onlineCoursesData } from "@/components/online-course/online-course-data";

export const metadata = {
  title: "Online Ethical Hacking Course in India | Netcoder Technology",
  description:
    "Join Netcoder Technology’s Online Ethical Hacking Course and learn cyber security, penetration testing, Linux, network security, vulnerability assessment, and ethical hacking through live practical training.",
};

export default function CoursePage() {
  return <OnlineCourseLanding course={onlineCoursesData["ethical-hacking-online"]} blogSection={<FoundationBlogCards />} />;
}
