import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Online Digital Marketing Training Program in India", description: "Join Netcoder Technology’s Online Digital Marketing Course and learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, and performance marketing through live practical training." };

const courseHeading = "Online Digital Marketing Training Program in India";
const courseDescription = "Join Netcoder Technology’s Online Digital Marketing Course and learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, and performance marketing through live practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Digital Marketing Training Program in India";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Digital Marketing  Program in India."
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
    "question": "Who can join Online Digital Marketing course?",
    "answer": "This Online Digital Marketing course is perfect for beginners, students, entrepreneurs, freelancers, and working professionals who want to build a career in digital marketing or grow their business online."
  },
  {
    "question": "Do I need any experience for Digital Marketing training?",
    "answer": "No prior experience is required. We start from basics like SEO, social media marketing, and website fundamentals and move to advanced strategies like Google Ads and performance marketing."
  },
  {
    "question": "What will I learn in Digital Marketing course online?",
    "answer": "You will learn SEO (Search Engine Optimization), Social Media Marketing (SMM), Google Ads (PPC), Email Marketing, Content Marketing, Affiliate Marketing, and Analytics tools like Google Analytics."
  },
  {
    "question": "Is Digital Marketing a good career option?",
    "answer": "Yes, Digital Marketing is one of the fastest-growing career fields. Every business needs online marketing experts to promote products, increase sales, and grow brand visibility."
  },
  {
    "question": "Will I work on real projects during training?",
    "answer": "Yes, you will work on live projects such as SEO campaigns, social media page growth, Google Ads campaigns, and website marketing strategies for real experience."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive a completion certificate in Digital Marketing which can help you in job applications, freelancing, and internships."
  },
  {
    "question": "Do you provide internship or job assistance?",
    "answer": "Yes, we provide internship opportunities, resume building support, interview preparation, and job assistance in Digital Marketing roles."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="digital-marketing-online" />;
}
