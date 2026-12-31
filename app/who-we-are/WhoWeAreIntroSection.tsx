import Image from "next/image";
import { Sora } from "next/font/google";
import styles from "./about.module.css";

const sora = Sora({ subsets: ["latin"] });

const stats = [
  {
    num: "2016",
    title: "Founded",
    text: "Started in Dharamshala by Nitin Kapoor.",
  },
  {
    num: "9",
    title: "Training areas",
    text: "Data Science & AI, Full Stack, Cyber Security, Digital Marketing, Design, AutoCAD, Animation and Content Creation.",
  },
  {
    num: "5",
    title: "Online programs",
    text: "Full Stack, Data Analytics, Data Science, Digital Marketing and Ethical Hacking, available across India.",
  },
  {
    num: "6",
    title: "Business services",
    text: "Websites, UI/UX, branding, social media, content and digital marketing.",
  },
];

export default function WhoWeAreIntroSection() {
  return (
    <div className={sora.className}>
      <section className={`${styles.wrap} ${styles.hero}`}>
        <div>
          <h1>Empowering future digital careers with industry-focused learning</h1>
          <p>
            Netcoder Technology is a career-focused EdTech company and training
            institute in Dharamshala, Himachal Pradesh. Since 2016, we have
            helped students and professionals build practical digital skills
            through classroom and online training.
          </p>
          <a className={styles.btn} href="#courses">
            Explore our programs
          </a>
        </div>
        <div className={styles.photo}>
          <Image
            src="/images/who-we-are/dharamshala-stadium.webp"
            alt="HPCA Stadium with the Dhauladhar mountains in Dharamshala"
            fill
            sizes="(max-width: 900px) 92vw, 540px"
            priority
          />
          <span>Dharamshala, Himachal Pradesh</span>
        </div>
      </section>

      <section className={styles.stats} id="courses">
        <div className={`${styles.wrap} ${styles.cards}`}>
          {stats.map((item) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.top}>
                <span className={styles.num}>{item.num}</span>
                <h3>{item.title}</h3>
              </div>
              <p className={styles.more}>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
