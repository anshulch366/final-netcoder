import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Online Ethical Hacking Course in India | Netcoder Technology", description: "Join Netcoder Technology’s Online Ethical Hacking Course and learn cyber security, penetration testing, Linux, network security, vulnerability assessment, and ethical hacking through live practical training." };

const courseHeading = "Online Ethical Hacking Course in India | Netcoder Technology";
const courseDescription = "Join Netcoder Technology’s Online Ethical Hacking Course and learn cyber security, penetration testing, Linux, network security, vulnerability assessment, and ethical hacking through live practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Ethical Hacking Course in India | Netcoder Technology";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Ethical Hacking  in India | Netcoder Technology."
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
    "question": "Who can join Online Ethical Hacking course?",
    "answer": "This Online Ethical Hacking course is ideal for beginners, students, IT professionals, cybersecurity enthusiasts, and anyone who wants to learn how to protect systems and networks from cyber attacks."
  },
  {
    "question": "Do I need any experience for Ethical Hacking training?",
    "answer": "No prior experience is required. We start with basics like networking, Linux fundamentals, and cybersecurity concepts, then move to advanced ethical hacking and penetration testing techniques."
  },
  {
    "question": "What will I learn in Ethical Hacking course online?",
    "answer": "You will learn network security, penetration testing, vulnerability assessment, web application security, Kali Linux tools, password cracking, and real-world cyber attack prevention techniques."
  },
  {
    "question": "Is Ethical Hacking a good career option?",
    "answer": "Yes, Ethical Hacking is a high-demand career in cybersecurity. Organizations need ethical hackers to secure their systems, prevent data breaches, and protect sensitive information from cyber threats."
  },
  {
    "question": "Will I work on real projects during training?",
    "answer": "Yes, you will work on real-world scenarios such as penetration testing labs, vulnerability scanning, network security analysis, and simulated cyber attack environments for practical experience."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive an Ethical Hacking certification after completing the course, which helps in job opportunities, freelancing, and building a strong cybersecurity career."
  },
  {
    "question": "Do you provide internship or job assistance?",
    "answer": "Yes, we provide internship opportunities, resume building, interview preparation, and job assistance for roles like Ethical Hacker, Security Analyst, and Penetration Tester."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="ethical-hacking-online" />;
}
