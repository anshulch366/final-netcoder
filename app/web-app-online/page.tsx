import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Online Full Stack & Native App Development Course in India", description: "Join Netcoder Technology’s Online Full Stack & Native App Development course and learn web development, mobile app development, frontend & backend technologies, APIs, databases, and native app development through live online training." };

const courseHeading = "Online Full Stack & Native App Development Course in India";
const courseDescription = "Join Netcoder Technology’s Online Full Stack & Native App Development course and learn web development, mobile app development, frontend & backend technologies, APIs, databases, and native app development through live online training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Full Stack & Native App Development Course in India";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Full Stack & Native App Development  in India."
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
    "question": "Who can join Full Stack & App Development course?",
    "answer": "This program is ideal for beginners, college students, and working professionals who want to build websites, web apps, and mobile applications from scratch."
  },
  {
    "question": "Do I need coding experience before joining?",
    "answer": "No prior experience is required. We start from basics like HTML, CSS, and JavaScript, then gradually move to advanced frameworks and backend development."
  },
  {
    "question": "What technologies will I learn?",
    "answer": "You will learn frontend (HTML, CSS, JavaScript, React), backend (Node.js, Express), databases (MongoDB/MySQL), and mobile app development basics."
  },
  {
    "question": "Will I build real projects during the course?",
    "answer": "Yes, you will work on real-world projects like portfolio websites, e-commerce apps, CRUD systems, and full-stack applications for hands-on experience."
  },
  {
    "question": "Will I get a certificate and placement support?",
    "answer": "Yes, you will receive a completion certificate and get guidance for internships, resume building, and job placement opportunities."
  },
  {
    "question": "Do you provide live projects or internships?",
    "answer": "Yes, selected students get internship opportunities and work on live projects to gain real industry experience in full stack and app development."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="web-app-online" />;
}
