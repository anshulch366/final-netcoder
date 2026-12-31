import Image from "next/image";
import styles from "./about.module.css";

export default function WhoWeAreIntroSection() {
  return (
    <section className={`${styles.section} ${styles.intro}`} aria-labelledby="who-we-are-title">
      <div className={styles.copy}>
        <h1 id="who-we-are-title" className={styles.title}>
          <span className={styles.accent}>Netcoder Technology</span> Empowering Future Digital Careers With Industry-Focused Learning
        </h1>
        <div className={styles.paragraphs}>
          <p>
            Netcoder Technology is a career-focused EdTech company and training institute in Dharamshala, Himachal Pradesh, founded in 2016 by Nitin Kapoor. We provide <strong>industry-oriented training programs</strong> designed to help students and professionals build practical, future-ready digital skills for today&apos;s technology-driven world. Our training areas include <strong>Data Science &amp; AI, Full Stack Web Development, Cyber Security, Digital Marketing, Graphic Design, UI/UX Design, Auto CAD, Animation, and Content Creation.</strong>
          </p>
          <p>
            Along with classroom learning, Netcoder Technology also offers <strong>online IT training programs across India</strong> through flexible mentorship-based learning. Our online programs cover <strong>Full Stack Web Development, Data Analytics, Data Science, Digital Marketing, and Ethical Hacking</strong> with practical assignments, live sessions, and project-based training designed for career growth and professional development.
          </p>
          <p>
            Beyond training, we also provide <strong>professional IT and digital services</strong> for businesses and startups, including website development, UI/UX design, branding, social media management, content creation, and digital marketing solutions. With a strong focus on practical learning, innovation, internships, and placement support, Netcoder Technology continues to empower learners and businesses in the evolving digital industry.
          </p>
        </div>
      </div>
      <div className={styles.visual}>
        <Image
          src="/images/who-we-are/intro.webp"
          alt="Learner surrounded by creative ideas and tools"
          width={768}
          height={768}
          priority
          sizes="(max-width: 700px) 90vw, 42vw"
        />
      </div>
    </section>
  );
}
