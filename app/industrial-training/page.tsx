import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Industrial Training & Internship in Dharamshala | Netcoder Technology", description: "Join Netcoder Technology’s Industrial Training & Internship program in Dharamshala for BCA, MCA, B.Tech, Polytechnic, MBA, and IT students with live projects and practical training." };

const courseHeading = "Industrial Training & Internship in Dharamshala | Netcoder Technology";
const courseDescription = "Join Netcoder Technology’s Industrial Training & Internship program in Dharamshala for BCA, MCA, B.Tech, Polytechnic, MBA, and IT students with live projects and practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Industrial Training & Internship in Dharamshala | Netcoder Technology";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Industrial  & Internship in Dharamshala | Netcoder Technology."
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
    "question": "Which Students Can Join This Industrial Training Program?",
    "answer": "This program is designed for BCA, BBA, MCA, MBA, B.Tech, M.Tech, BE, and Polytechnic students who need practical industrial training and internship experience during their academic programs."
  },
  {
    "question": "Do You Provide 4 Weeks, 6 Weeks & 6 Months Internship Programs?",
    "answer": "Yes, Netcoder Technology provides flexible industrial training and internship durations including 4 weeks, 6 weeks, and 6 months programs according to university and college requirements."
  },
  {
    "question": "Will Students Work On Live Industry Projects During Training?",
    "answer": "Yes, students gain practical exposure through live projects, real-world assignments, and hands-on technical tasks related to modern IT and digital technologies."
  },
  {
    "question": "Which Technologies & Domains Are Covered In The Internship?",
    "answer": "The program includes practical training in Full Stack Development, Digital Marketing, Cyber Security, Data Analytics, Graphic & Web Designing, Python technologies, UI/UX Design, and more."
  },
  {
    "question": "Why Is Industrial Training Important For IT & Technical Students?",
    "answer": "Industrial training helps students improve practical skills, project experience, technical confidence, and industry understanding, making them more prepared for jobs, freelancing, and future career opportunities."
  },
  {
    "question": "Will I receive a certificate after internship?",
    "answer": "Yes, upon successful completion of the internship, you will receive an industry-recognized certificate along with project experience to showcase in your portfolio."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="industrial-training" />;
}
