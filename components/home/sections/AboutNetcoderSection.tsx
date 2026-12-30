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
              Established in 2016 and now backed by 10 years of hands-on training excellence,
              Netcoder Technology is a leading EdTech company located in Dari, Dharamshala
              (Himachal Pradesh). Built to bridge the gap between traditional classroom theory and
              modern industry expectations, we deliver practical, career-focused education for
              students, graduates, and aspiring professionals.
            </p>

            <p>
              Our curriculum covers high-demand IT and creative domains including Full Stack
              Development (MERN, MEAN &amp; Laravel), AI &amp; Machine Learning, Data Science &amp;
              Analytics, Cyber Security, UI/UX &amp; Graphic Design, Video Editing, AutoCAD, and
              Digital Marketing. Every program is taught through live projects, real-world
              assignments, and direct mentorship from practicing engineers and designers.
            </p>

            <p>
              Learning with Netcoder equips you with job-ready technical depth, a strong project
              portfolio, internship exposure, and dedicated career &amp; placement support&mdash;giving
              you the confidence and skills to build a lasting career in global tech, freelancing,
              or digital product teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
