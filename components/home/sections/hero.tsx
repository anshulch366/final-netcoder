import styles from "@/app/home.module.css";
import Image from "next/image";
import { ArrowForwardIcon } from "../AcademyIcons";
import Particles from "./Particles";

export default function HeroSection() {
  return (
    <section className={`${styles.academyHero} ${styles.referenceHero}`} aria-labelledby="hero-title">
      <div className={styles.heroParticles} aria-hidden="true">
        <Particles
          particleColors={["#FF5532"]}
          particleCount={350}
          particleSpread={10}
          speed={0.12}
          particleBaseSize={64}
          glow={0.65}
          twinkle={0.3}
          moveParticlesOnHover={false}
          sizeRandomness={0.8}
          depthOfField={0.1}
          connections={false}
          clickBurst={false}
          drift="up"
          driftSpeed={0.18}
          intro
          opacity={0.82}
          pixelRatio={1}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div className={styles.container}>
        <div className={styles.referenceHeroCopy} data-hero-copy>
          <p className={styles.referenceHeroEyebrow}>Netcoder Technology <span>|</span> Dharamshala &amp; Online</p>
          <h1 id="hero-title" className={styles.referenceHeroTitle}>
            Upgrade <span>Your Future</span><br />with IT Skills
          </h1>
          <p className={styles.referenceHeroDescription}>
            Build in-demand skills with hands-on courses, experienced mentors, and projects shaped around real work.
          </p>
          <a href="/courses" className={styles.referenceHeroButton}>
            Get started <ArrowForwardIcon className={styles.iconSm} />
          </a>
          <nav className={styles.heroSkillChips} aria-label="Explore skills">
            {["UI/UX Design", "Software Testing", "Web Development", "Cyber Security", "Data Analytics", "Digital Marketing", "Python", "DevOps"].map((skill) => (
              <a href="/courses" key={skill}>{skill}</a>
            ))}
          </nav>
        </div>

        <div className={styles.heroBento} data-hero-visual>
          <figure className={`${styles.heroBentoPhoto} ${styles.heroBentoStudent}`}>
            <Image src="/site-assets/images/netcoder classroom.webp" alt="Students learning together in a Netcoder classroom" fill priority sizes="(max-width: 700px) 45vw, 22vw" />
            <figcaption>Learn together. Build with confidence.</figcaption>
          </figure>
          <article className={`${styles.heroBentoStat} ${styles.heroBentoLearners}`}>
            <strong>45,000+</strong><span>learners trained</span>
          </article>
          <figure className={`${styles.heroBentoPhoto} ${styles.heroBentoWorkshop}`}>
            <Image src="/site-assets/images/Internship-Students.webp" alt="Netcoder learners celebrating their course projects" fill sizes="(max-width: 700px) 50vw, 28vw" />
          </figure>
          <article className={`${styles.heroBentoStat} ${styles.heroBentoMentors}`}>
            <strong>1:1</strong><span>mentor guidance</span>
          </article>
          <a href="/courses" className={styles.heroBentoCta}>
            <span>Find your next step</span>
            <strong>Choose a course that moves you forward.</strong>
            <span className={styles.heroBentoCtaLink}>Explore courses <ArrowForwardIcon className={styles.iconSm} /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
