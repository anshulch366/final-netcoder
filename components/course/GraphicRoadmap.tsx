"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./GraphicRoadmap.module.css";

const steps = [
  {
    title: "Discover Your",
    accent: "Creative Direction",
    detail: "Explore where graphic design is used, from brand identities to social media and digital campaigns.",
  },
  {
    title: "Build Design",
    accent: "Foundations",
    detail: "Learn color, typography, layout, and composition so every design has a clear purpose.",
  },
  {
    title: "Master",
    accent: "Creative Tools",
    detail: "Practice with Photoshop, Illustrator, and other tools to bring your ideas to life.",
  },
  {
    title: "Create",
    accent: "Real Projects",
    detail: "Design logos, posters, and social media graphics using practical briefs and feedback.",
  },
  {
    title: "Shape Your",
    accent: "Portfolio",
    detail: "Select and refine your strongest work to show your skills and creative process.",
  },
  {
    title: "Prepare For Your",
    accent: "Next Step",
    detail: "Learn how to present your work and approach opportunities in design or freelancing.",
  },
];

export default function GraphicRoadmap() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateActiveCount = () => {
      frame = 0;
      const steps = stepsRef.current;
      if (!steps) return;

      const activationLine = window.innerHeight * 0.65;
      const count = Array.from(steps.children).filter(
        (step) => step.getBoundingClientRect().top <= activationLine,
      ).length;
      setActiveCount(count);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveCount);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section className={styles.roadmap} aria-labelledby="graphic-roadmap-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>YOUR CREATIVE JOURNEY</p>
        <h2 id="graphic-roadmap-title">Your graphic design roadmap</h2>
        <ol className={styles.steps} ref={stepsRef}>
          {steps.map((step, index) => (
            <li className={styles.step} key={step.title}>
              <span className={`${styles.number} ${index < activeCount ? styles.numberActive : ""}`} aria-hidden="true">{index + 1}</span>
              <div className={styles.card}>
                <h3>{step.title} <span>{step.accent}</span></h3>
                <p>{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
