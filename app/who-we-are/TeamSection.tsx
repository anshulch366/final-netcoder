"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./TeamSection.module.css";

type Member = { name: string; role: string; image?: string };

const team: Member[] = [
  { name: "Founder Name", role: "Founder & Director" },
  { name: "Employee One", role: "Frontend Trainer" },
  { name: "Employee Two", role: "Backend Trainer" },
  { name: "Employee Three", role: "UI/UX Designer" },
  { name: "Employee Four", role: "MERN Mentor" },
  { name: "Employee Five", role: "Placement Coordinator" },
  { name: "Employee Six", role: "Student Counsellor" },
];

const initials = (name: string) =>
  name.split(" ").map((word) => word[0]).slice(0, 2).join("");

export default function TeamSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !(card instanceof HTMLElement)) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section className={styles.section} aria-labelledby="team-heading">
      <div className={styles.header}>
        <div>
          <h2 id="team-heading" className={styles.heading}>Meet our team</h2>
          <p className={styles.intro}>
            The people who teach, mentor and guide our students every day.
          </p>
        </div>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => move(-1)}
            disabled={atStart}
            aria-label="Previous team member"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => move(1)}
            disabled={atEnd}
            aria-label="Next team member"
          >
            →
          </button>
        </div>
      </div>

      <ul ref={trackRef} className={styles.track} onScroll={update} tabIndex={0}>
        {team.map((member) => (
          <li
            key={member.name}
            className={styles.card}
          >
            <div className={styles.photo}>
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 600px) 80vw, 280px"
                  className={styles.img}
                />
              ) : (
                <span aria-hidden="true">{initials(member.name)}</span>
              )}
            </div>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
