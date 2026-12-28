import styles from "@/app/home.module.css";
import Image from "next/image";
import { ALUMNI_STORIES } from "../home-data";
import { useRef } from "react";

export default function LearnerStoriesSection() {
  const alumniTrackRef = useRef<HTMLDivElement>(null);
  const activeAlumniIndexRef = useRef(0);

  function scrollAlumni(direction: -1 | 1) {
    const nextIndex = Math.max(0, Math.min(ALUMNI_STORIES.length - 1, activeAlumniIndexRef.current + direction));
    activeAlumniIndexRef.current = nextIndex;
    const track = alumniTrackRef.current;
    const card = track?.children[nextIndex];
    if (!track || !(card instanceof HTMLElement)) return;
    const scrollTarget = track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: scrollTarget, behavior: reduceMotion ? "auto" : "smooth" });
  }
  return (
    <section className={`${styles.sectionSubtle} ${styles.alumniSection}`} aria-labelledby="alumni-heading" data-scroll-reveal>
      <div className={styles.container}>
        <div className={styles.sectionHeaderSpread}>
          <div>
            <span className={styles.monoEyebrow}>Testimonials &amp; Career Transformations</span>
            <h2 id="alumni-heading" className={styles.sectionTitle}>
              Hear it From Our Learners
            </h2>
            <p className={styles.sectionSubtitle}>
              Swipe or scroll through real Netcoder alumni career transitions from Dharamshala classrooms and live online cohorts.
            </p>
          </div>
          <div className={styles.scrollNavBtns}>
            <button
              type="button"
              className={styles.scrollArrowBtn}
              onClick={() => scrollAlumni(-1)}
              aria-label="Scroll alumni stories left"
            >
              &larr;
            </button>
            <button
              type="button"
              className={styles.scrollArrowBtn}
              onClick={() => scrollAlumni(1)}
              aria-label="Scroll alumni stories right"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div ref={alumniTrackRef} className={styles.alumniScrollTrack} data-scroll-stagger>
          {ALUMNI_STORIES.map((story, index) => (
            <article key={story.name} className={styles.alumniCard}>
              <div className={styles.alumniVisual}>
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  sizes="(max-width: 720px) 85vw, 310px"
                />
                <span className={styles.alumniStoryIndex}>STORY 0{index + 1}</span>
                <div className={styles.alumniJourney}>
                  <span>{story.before}</span>
                  <strong><span aria-hidden="true">&rarr;</span> {story.role}</strong>
                </div>
              </div>
              <div className={styles.alumniBody}>
                <div className={styles.alumniTopRow}>
                  <div>
                    <h3>{story.name}</h3>
                    <small>Netcoder learner</small>
                  </div>
                </div>
                <blockquote className={styles.alumniQuote}>{story.quote}</blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
