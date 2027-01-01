"use client";

import { Faq6, type FaqItem } from "@/components/ui/faq-06";

const faqs: FaqItem[] = [
  {
    id: "what-makes-different",
    question: "What Makes Netcoder Different?",
    answer:
      "Netcoder Technology focuses on practical learning, industry-oriented training, and real-world project experience. Our programs are designed to help students and professionals build job-ready skills that match current digital industry requirements.",
  },
  {
    id: "placement-support",
    question: "Does Netcoder Provide Placement Support?",
    answer:
      "Yes, we provide career guidance, portfolio development support, interview preparation, and placement assistance to help learners explore better opportunities in the IT and digital industry.",
  },
  {
    id: "programs-offered",
    question: "Which Programs Does Netcoder Offer?",
    answer:
      "We offer training in Data Science & AI, Data Analytics, Cyber Security, Full Stack Development, Python, Digital Marketing, UI/UX Design, Graphic Design, Animation, AutoCAD, and Content Creation.",
  },
  {
    id: "business-services",
    question: "Does Netcoder Offer Business Services?",
    answer:
      "Yes, apart from training, we provide professional IT and digital solutions including website development, branding, UI/UX design, social media management, content creation, and digital marketing services for startups and businesses.",
  },
  {
    id: "who-can-join",
    question: "Who Can Join Netcoder’s Programs?",
    answer:
      "Our programs are suitable for students, graduates, working professionals, freelancers, entrepreneurs, and anyone looking to build technical, creative, or digital skills for career growth or business development.",
  },
  {
    id: "prior-knowledge",
    question: "Do I Need Prior Technical Knowledge To Join?",
    answer:
      "No. Many of our beginner-level programs are designed for students and freshers with no prior technical background. Our trainers guide learners from fundamentals to advanced concepts through structured learning paths.",
  },
  {
    id: "online-offline",
    question: "Are Classes Available Online And Offline?",
    answer:
      "Yes, Netcoder Technology offers both online and classroom-based training programs, allowing learners to choose the mode that best fits their schedule, location, and learning preferences.",
  },
  {
    id: "live-projects",
    question: "Will I Work On Live Projects During Training?",
    answer:
      "Absolutely. We emphasize hands-on learning through live projects, practical assignments, case studies, and portfolio-building activities that help learners gain real industry exposure.",
  },
  {
    id: "certificates",
    question: "Do You Provide Certificates After Course Completion?",
    answer:
      "Yes, learners receive a course completion certificate after successfully finishing their training, projects, and assessments, helping strengthen their professional profile and career opportunities.",
  },
  {
    id: "how-to-enroll",
    question: "How Can I Enroll In A Course At Netcoder?",
    answer:
      "You can enroll by contacting our team through the website, visiting our training center, or submitting an inquiry form. Our counselors will help you choose the right program based on your career goals and interests.",
  },
];

export default function FaqSection() {
  return (
    <Faq6
      badge="FAQs"
      title={
        <>
          Frequently Asked{" "}
          <span>Questions</span>
        </>
      }
      description="Find answers to common questions about Netcoder Technology, our professional IT training programs, digital learning approach, placement support, and career-focused opportunities in today’s technology-driven industry."
      faqs={faqs}
      defaultOpenId={faqs[0].id}
    />
  );
}
