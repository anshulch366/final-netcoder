"use client";

import { useState } from "react";
import styles from "./faq-section.module.css";

const faqs = [
  {
    question: "What Makes Netcoder Different?",
    answer:
      "Netcoder Technology focuses on practical learning, industry-oriented training, and real-world project experience. Our programs are designed to help students and professionals build job-ready skills that match current digital industry requirements.",
  },
  {
    question: "Does Netcoder Provide Placement Support?",
    answer:
      "Yes, we provide career guidance, portfolio development support, interview preparation, and placement assistance to help learners explore better opportunities in the IT and digital industry.",
  },
  {
    question: "Which Programs Does Netcoder Offer?",
    answer:
      "We offer training in Data Science & AI, Data Analytics, Cyber Security, Full Stack Development, Python, Digital Marketing, UI/UX Design, Graphic Design, Animation, AutoCAD, and Content Creation.",
  },
  {
    question: "Does Netcoder Offer Business Services?",
    answer:
      "Yes, apart from training, we provide professional IT and digital solutions including website development, branding, UI/UX design, social media management, content creation, and digital marketing services for startups and businesses.",
  },
  {
    question: "Who Can Join Netcoder’s Programs?",
    answer:
      "Our programs are suitable for students, graduates, working professionals, freelancers, entrepreneurs, and anyone looking to build technical, creative, or digital skills for career growth or business development.",
  },
  {
    question: "Do I Need Prior Technical Knowledge To Join?",
    answer:
      "No. Many of our beginner-level programs are designed for students and freshers with no prior technical background. Our trainers guide learners from fundamentals to advanced concepts through structured learning paths.",
  },
  {
    question: "Are Classes Available Online And Offline?",
    answer:
      "Yes, Netcoder Technology offers both online and classroom-based training programs, allowing learners to choose the mode that best fits their schedule, location, and learning preferences.",
  },
  {
    question: "Will I Work On Live Projects During Training?",
    answer:
      "Absolutely. We emphasize hands-on learning through live projects, practical assignments, case studies, and portfolio-building activities that help learners gain real industry exposure.",
  },
  {
    question: "Do You Provide Certificates After Course Completion?",
    answer:
      "Yes, learners receive a course completion certificate after successfully finishing their training, projects, and assessments, helping strengthen their professional profile and career opportunities.",
  },
  {
    question: "How Can I Enroll In A Course At Netcoder?",
    answer:
      "You can enroll by contacting our team through the website, visiting our training center, or submitting an inquiry form. Our counselors will help you choose the right program based on your career goals and interests.",
  },
];

export default function FaqSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.title} id="faq-title">
            Frequently Asked <span>Questions</span>
          </h2>
          <p>
            Find answers to common questions about Netcoder Technology, our professional IT training programs,
            digital learning approach, placement support, and career-focused opportunities in today’s
            technology-driven industry.
          </p>
        </header>

        <div className={styles.list}>
          {faqs.map((faq, index) => {
            const isOpen = openItems.has(index);
            const panelId = `faq-answer-${index}`;

            return (
              <div className={styles.item} data-open={isOpen} key={faq.question}>
                <h3 className={styles.question}>
                  <button
                    className={styles.trigger}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.icon} aria-hidden="true" />
                  </button>
                </h3>
                <div className={styles.panel} id={panelId} aria-hidden={!isOpen}>
                  <div className={styles.panelContent}>
                    <p className={styles.answer}>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
