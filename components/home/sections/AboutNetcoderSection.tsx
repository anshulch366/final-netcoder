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
              Netcoder Technology is a fast-growing EdTech company in Dharamshala, Himachal Pradesh, offering industry-oriented IT and multimedia education for students, graduates, and professionals. We bridge the gap between academic learning and real-world industry demands.
            </p>
            <p>
              Our future-ready programs include Data Science, AI &amp; Machine Learning, Data Analytics, Cyber Security, MERN &amp; MEAN Stack Development, Digital Marketing, Graphic and UI/UX Design, Animation, Multimedia, and Content Creation. Through hands-on projects, practical assignments, and expert mentorship, learners build technical expertise and creative problem-solving skills.
            </p>
            <p>
              We also support learners with internships, portfolio development, career guidance, and placement assistance, helping them confidently step into tomorrow&apos;s digital workforce.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
