import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Bootcamp", description: "" };

const courseHeading = "Bootcamp";
const courseDescription = "Contact Netcoder Technology for current details about the Bootcamp program, including its schedule and eligibility.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Bootcamp";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Bootcamp."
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
    "question": "Who can join the Bootcamp program?",
    "answer": "Contact Netcoder Technology to discuss the current prerequisites, schedule, and whether this bootcamp program fits your goals."
  },
  {
    "question": "Is practical work included?",
    "answer": "The program includes guided practice and project work. Contact the team for the current syllabus and batch details."
  },
  {
    "question": "How do I ask about fees and schedule?",
    "answer": "Use the contact link on this page to ask Netcoder Technology about current batches, schedule, and fees."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="bootcamp" />;
}
