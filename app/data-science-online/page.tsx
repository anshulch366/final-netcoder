import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Online Data Science & AI Course | Live Classes | Netcoder", description: "Join Netcoder Technology’s Online Data Science, Machine Learning & AI Course and learn Python, AI, machine learning, Power BI, SQL, and analytics through live practical training and real-world projects." };

const courseHeading = "Online Data Science & AI Course | Live Classes | Netcoder";
const courseDescription = "Join Netcoder Technology’s Online Data Science, Machine Learning & AI Course and learn Python, AI, machine learning, Power BI, SQL, and analytics through live practical training and real-world projects.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Data Science & AI Course | Live Classes | Netcoder";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Data Science & AI  | Live Classes | Netcoder."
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
    "question": "Who can join Data Science & AI course?",
    "answer": "This course is ideal for beginners, graduates, and working professionals who want to build a career in Data Science, Artificial Intelligence, and Machine Learning."
  },
  {
    "question": "Do I need a strong math or coding background?",
    "answer": "No, you don’t need advanced math or coding knowledge. We start from basics and gradually cover Python, statistics, and machine learning concepts in a simple way."
  },
  {
    "question": "What technologies will I learn?",
    "answer": "You will learn Python, NumPy, Pandas, Matplotlib, Machine Learning, Deep Learning, AI models, and tools like Jupyter Notebook and Scikit-learn."
  },
  {
    "question": "Will I work on real-world data projects?",
    "answer": "Yes, you will work on real datasets like sales prediction, fraud detection, recommendation systems, and AI-based classification projects."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive a recognized certificate after completing the course, which helps in job applications and internships."
  },
  {
    "question": "Is there internship or placement support?",
    "answer": "Yes, we provide internship opportunities, project-based learning, resume building, and placement assistance for eligible students."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="data-science-online" />;
}
