import { CheckCircle2 } from "lucide-react";
import FoundationBlogCards from "@/components/course/FoundationBlogCards";
import styles from "./career.module.css";

export const metadata = {
  title: "Netcoder Technology | Career",
  description:
    "Discover Netcoder Technology, a premier IT training institute in Dharamshala. Learn about our mission to empower students with essential tech skills, expert instruction, and real-world experience for a successful career in IT.",
};

const HIGHLIGHTS = [
  "Project-Based Learning",
  "Soft Skills Development",
  "Community Engagement",
  "Internships",
];

const ALUMNI = [
  { name: "Aditiya Thakur", role: "Full-Stack Developer", company: "Signore Technologies Pvt. Ltd.", image: "/site-assets/images/aditiya.webp" },
  { name: "Akshay Bhardwaj", role: "Graphic Designer", company: "Swiftedge Solutions Pvt. Ltd.", image: "/site-assets/images/akshay.webp" },
  { name: "Sunil", role: "Graphic Designer", company: "Social Gtm", image: "/site-assets/images/sunil.webp" },
  { name: "Sapna", role: "Front-End Developer", company: "Unmetered Technologies LLP", image: "/site-assets/images/sapna.webp" },
  { name: "Manju", role: "Graphic Designer", company: "Cube Infotech", image: "/site-assets/images/Manju.webp" },
  { name: "Saurabh Guleria", role: "UI/UX Designer", company: "App Mechanic", image: "/site-assets/images/Saurabh.webp" },
  { name: "Shivdeep Singh", role: "Sr. Port Engineer", company: "Smith Enterprises At JNPT", image: "/site-assets/images/Shivdeep.webp" },
  { name: "Akhil Katoch", role: "Full-Stack Developer", company: "RichestSoft", image: "/site-assets/images/Akhil.webp" },
  { name: "Abhishek Bhardwaj", role: "Sr. Graphic Designer", company: "Social Simba", image: "/site-assets/images/abhishek.webp" },
  { name: "Harshit Awasthi", role: "UI/UX Designer", company: "Development Logics", image: "/site-assets/images/harshit.webp" },
  { name: "Manohar Lal", role: "Full-Stack Developer", company: "Cubix Technologies", image: "/site-assets/images/manhor.webp" },
  { name: "Rohit Jaswal", role: "UI/UX Designer", company: "The Vagabond", image: "/site-assets/images/rohit.webp" },
];

export default function CareerPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>Career</h1>
          <p className={styles.heroSubtitle}>
            Build practical tech and creative skills, learn from real projects, and take the next step in your career with Netcoder Technology.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.futureGrid}`}>
          <div className={styles.futureCopy}>
            <p className={styles.eyebrow}>Career Growth</p>
            <h2>We Make <span>Students Creative Future</span></h2>
            <p>
              Encourage students to work on real-world projects from the beginning. This could include designing logos, websites, branding materials, and full-stack applications. Practical experience is invaluable in building a lasting career.
            </p>
            <ul className={styles.checksGrid}>
              {HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} color="#ff5532" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.futureMedia}>
            <img src="/site-assets/images/future.webp" alt="Creative Future at Netcoder Technology" loading="lazy" />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionMuted}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Placements</p>
            <h2>Our <span>Alumni</span></h2>
            <p>Empowering our alumni to shape the future, one success story at a time.</p>
          </div>

          <div className={styles.alumniGrid}>
            {ALUMNI.map((person) => (
              <article key={person.name} className={styles.alumniCard}>
                <div className={styles.alumniAvatar}>
                  <img src={person.image} alt={person.name} loading="lazy" />
                </div>
                <h3>{person.name}</h3>
                <p className={styles.alumniRole}>{person.role}</p>
                <p className={styles.alumniCompany}>{person.company}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Open Roles</p>
            <h2>Start your career With <span>Netcoder Technology</span></h2>
            <p>If you are motivated and driven to succeed, we invite you to apply today!</p>
          </div>

          <div className={styles.jobsFrameWrap}>
            <iframe
              src="https://optimhire.com/d/Search-job-iframe?ref_code=netcoder-technology&skill=&positions=&dark_color=fb8454&light_color=62abb3"
              title="Netcoder Technology Career Opportunities"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <FoundationBlogCards />
    </main>
  );
}
