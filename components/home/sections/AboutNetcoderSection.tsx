import Image from "next/image";
import styles from "./about-netcoder.module.css";

export default function AboutNetcoderSection() {
  return (
    <section
      id="about-netcoder"
      className={styles.section}
      aria-labelledby="about-netcoder-heading"
      data-scroll-reveal
    >
      <div className={styles.inner}>
        <div className={styles.mediaWrap}>
          <Image
            src="/images/about/hpca-stadium-dhauladhar.webp"
            alt="Sunset over Dharamshala and the Dhauladhar mountains above HPCA Stadium"
            width={1600}
            height={1067}
            sizes="(max-width: 900px) 100vw, 520px"
            className={styles.mediaImage}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>What is Netcoder Technology</span>
          <h2 id="about-netcoder-heading" className={styles.title}>
            <span className={styles.accent}>Netcoder Technology</span> &ndash; An EdTech Company
            Empowering Future Digital Careers
          </h2>

          <div className={styles.body}>
            <p>
              Established in 2016, Netcoder Technology is a leading EdTech company in Dari, Dharamshala, with 10 years of hands-on training experience. We bridge classroom learning and industry needs through practical, career-focused programs in Full Stack Development, AI and Machine Learning, Data Science, Cyber Security, UI/UX and Graphic Design, Video Editing, AutoCAD, and Digital Marketing. Students learn through live projects, real-world assignments, and mentorship from experienced professionals. Our programs build job-ready skills, strong portfolios, and industry exposure, supported by dedicated career and placement guidance to help learners pursue opportunities in technology, freelancing, and digital product teams.
            </p>

            <p>

            </p>

            <p>

            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
