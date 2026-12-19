import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Online Data Analytics Course | Power BI & SQL Training", description: "Join Netcoder Technology’s Online Data Analytics Course and learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization through live online training and practical projects." };

const courseHeading = "Online Data Analytics Course | Power BI & SQL Training";
const courseDescription = "Join Netcoder Technology’s Online Data Analytics Course and learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization through live online training and practical projects.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Data Analytics Course | Power BI & SQL Training";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Data Analytics  | Power BI & SQL."
  },
  {
    "title": "Tools and workflow",
    "detail": "Practise the tools and workflows used to complete common tasks in this field."
  },
  {
    "title": "Guided project work",
    "detail": "Apply new concepts in structured exercises and practical projects."
  }
];
const courseFaqs = [
  {
    "question": "How Are Online Data Analytics Classes Conducted?",
    "answer": "Our online classes are conducted through live interactive sessions with expert mentors, practical demonstrations, assignments, and real-time doubt support to ensure an effective learning experience."
  },
  {
    "question": "Is This Online Course Beginner Friendly?",
    "answer": "Yes, this training program is designed for beginners, students, graduates, and working professionals who want to build practical skills in analytics, reporting, and data visualization."
  },
  {
    "question": "Which Analytics Tools Will I Learn?",
    "answer": "The course covers Excel, Power BI, SQL, dashboard creation, reporting tools, and data visualization techniques used in modern analytics and business environments."
  },
  {
    "question": "Are Live Projects Included In Training?",
    "answer": "Yes, students work on practical assignments, case studies, dashboards, and real-world analytics projects to gain hands-on industry experience."
  },
  {
    "question": "Can I Access Recorded Sessions Later?",
    "answer": "Yes, recorded sessions and learning resources are provided so students can revise concepts and continue learning at their own pace."
  },
  {
    "question": "What Career Roles Can I Apply For?",
    "answer": "After completing the program, learners can explore opportunities such as Data Analyst, Business Analyst, Reporting Analyst, Dashboard Developer, and Analytics Associate."
  },
  {
    "question": "Do You Provide Certification & Career Support?",
    "answer": "Yes, Netcoder Technology provides certification, project guidance, portfolio support, interview preparation, and career assistance for learners."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="data-analytics-online" />;
}
