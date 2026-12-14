"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./employee-lanyards.module.css";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

const badgeBack = "/images/academy/team-badge.svg";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const profiles = [
  { name: "Sanjeev Kapoor", profession: "Full Stack Developer" },
  { name: "Sahil Sandhu", profession: "Full Stack Software Developer" },
  { name: "Sammar Kapoor", profession: "Video Editing" },
  { name: "Aman Dogra", profession: "AutoCAD" },
  { name: "Vivek", profession: "AI & ML Data Science" },
].map(({ name, profession }) => {
  const initials = name.split(" ").map((part) => part[0]).join("");
  const face = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
    <rect width="400" height="600" fill="#fff8f4"/>
    <g font-family="Arial,sans-serif" text-anchor="middle" fill="#202020">
      <text x="200" y="130" font-size="34" font-weight="bold">netcoder</text>
      <circle cx="200" cy="291" r="93" fill="#ffe2d7"/>
      <text x="200" y="318" font-size="78" font-weight="bold">${initials}</text>
      <text x="200" y="458" font-size="35" font-weight="bold">${escapeXml(name)}</text>
      <text x="200" y="499" font-size="21">${escapeXml(profession)}</text>
    </g>
  </svg>`;
  return { name, avatar: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(face)}` };
});

export default function EmployeeLanyards() {
  const section = useRef<HTMLElement>(null);
  const [showLanyards, setShowLanyards] = useState(false);

  useEffect(() => {
    if (!section.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nearby = false;
    const update = () => setShowLanyards(nearby && !motion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        nearby = entry.isIntersecting;
        update();
      },
      { rootMargin: "250px" }
    );
    observer.observe(section.current);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <section className={styles.section} ref={section} aria-labelledby="academy-team-heading">
      <div className={styles.inner}>
        <h2 id="academy-team-heading">Meet our team</h2>
        <ul className={styles.row}>
        {profiles.map(({ name, avatar }) => (
          <li key={name}>
            <div className={styles.stage}>
              {!showLanyards && (
                <div className={styles.fallback} aria-hidden="true">
                  <img src={avatar} alt="" loading="lazy" />
                </div>
              )}
              {showLanyards && (
                <Lanyard
                  frontImage={avatar}
                  backImage={badgeBack}
                  strapImage="/images/academy/team-band.svg"
                  imageFit="cover"
                  cardColor="#ffffff"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.3}
                  size={0.6}
                  anchor="center"
                  strapLength={0.5}
                  strapColor="#111111"
                  strapWidth={0.65}
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.5}
                  interactive
                  intro
                />
              )}
            </div>
            <h3>{name}</h3>
          </li>
        ))}
        </ul>
      </div>
    </section>
  );
}