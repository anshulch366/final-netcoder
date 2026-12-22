"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import styles from "./learning-roadmap.module.css";

const STEPS = [
  {
    step: "Step 01",
    duration: "Week 1",
    title: "Choose Your Career Track",
    description:
      "Meet our counselors for a 1:1 goal mapping session and pick the right path across Full Stack AI, Data Science, UI/UX, Cyber Security, or Digital Marketing.",
  },
  {
    step: "Step 02",
    duration: "Weeks 2–6",
    title: "Master Core Foundations",
    description:
      "Learn step by step in Dharamshala classrooms or live online batches with structured labs, daily practice, and direct doubt clearing from mentors.",
  },
  {
    step: "Step 03",
    duration: "Weeks 7–16",
    title: "Build Real Industry Projects",
    description:
      "Ship production-style web apps, analytics dashboards, security audits, or live ad campaigns shaped around actual company workflows.",
  },
  {
    step: "Step 04",
    duration: "Weeks 17–20",
    title: "Mentor Code Reviews & Portfolio",
    description:
      "Polish your GitHub, Behance, or campaign case studies with weekly 1:1 reviews so your work stands out immediately to hiring teams.",
  },
  {
    step: "Step 05",
    duration: "Career Launch",
    title: "Internship & Placement Support",
    description:
      "Graduate with a verified Netcoder certificate, mock technical & HR interviews, resume refinement, and active placement guidance.",
  },
];

export default function LearningRoadmapSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section className={styles.section} aria-labelledby="roadmap-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Learning Roadmap</span>
          <h2 id="roadmap-heading" className={styles.title}>
            Your path from <span className={styles.accent}>beginner to hired</span>
          </h2>
          <p className={styles.subtitle}>
            Scroll through the five guided milestones every Netcoder learner follows to move from
            fundamentals to real industry roles.
          </p>
        </header>

        <div ref={timelineRef} className={styles.timeline}>
          <div className={styles.railTrack} aria-hidden="true">
            <motion.div className={styles.railFill} style={{ scaleY }} />
          </div>

          {STEPS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={item.step} className={styles.stepRow}>
                <motion.div
                  className={styles.node}
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  aria-hidden="true"
                >
                  <span className={styles.nodeNum}>{idx + 1}</span>
                </motion.div>

                <span
                  className={`${styles.connector} ${isLeft ? styles.connectorLeft : styles.connectorRight}`}
                  aria-hidden="true"
                />

                <motion.article
                  className={`${styles.card} ${isLeft ? styles.cardLeft : styles.cardRight}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.stepTag}>{item.step}</span>
                    <span className={styles.duration}>{item.duration}</span>
                  </div>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepDesc}>{item.description}</p>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
