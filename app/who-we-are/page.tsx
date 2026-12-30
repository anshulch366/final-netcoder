import Link from "next/link";
import Image from "next/image";
import { PageLink } from "@/components/layout/PageTransition";
import { CampaignIcon, CodeBlocksIcon, PsychologyIcon, ShieldLockIcon, WorkspacePremiumIcon, QueryStatsIcon } from "@/components/home/AcademyIcons";
import WhyNetcoderSection from "@/components/home/sections/WhyNetcoderSection";
import AboutNetcoderSection from "@/components/home/sections/AboutNetcoderSection";
import PlacedStudentsSection from "@/components/home/sections/PlacedStudentsSection";
import LearnerStories from "@/components/home/sections/LearnerStories";
import library from "@/components/resources/ResourceStudio.module.css";
import styles from "./about.module.css";
import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/who-we-are",
  "About Netcoder Technology in Dharamshala",
  "Founded in Dharamshala in 2016, Netcoder Technology teaches practical technology and creative skills and helps businesses build for the digital world.",
);

const courses = [
  { title: "Full Stack Development", description: "Build complete web applications with frontend, backend and database skills.", href: "/fullstack-web-development", Icon: CodeBlocksIcon },
  { title: "Web Designing", description: "Create responsive websites with thoughtful layouts and clear visual design.", href: "/web-designing", Icon: WorkspacePremiumIcon },
  { title: "Digital Marketing", description: "Learn search, social campaigns, content and performance measurement.", href: "/digital-marketing", Icon: CampaignIcon },
  { title: "AutoCAD", description: "Build drafting and technical drawing skills with practical exercises.", href: "/autocad", Icon: QueryStatsIcon },
  { title: "Cyber Security", description: "Explore security fundamentals, ethical testing and defensive practice.", href: "/cyber-security", Icon: ShieldLockIcon },
  { title: "AI & Machine Learning", description: "Explore data, machine learning concepts and practical AI applications.", href: "/data-science-machine-learning", Icon: PsychologyIcon },
];

export default function WhoWeArePage() {
  return (
    <div className={`${library.studio} ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Who we are?</p>
          <h1 id="about-title">Local roots<br /><span>Digital futures</span></h1>
          <p className={styles.intro}>We are Netcoder Technology, established in 2016 by Nitin Kapoor. We bring practical learning and digital services together. We help learners build skills and businesses make their mark online.</p>
          <div className={styles.heroFacts}><div><strong>2016</strong><span>Established in Dharamshala</span></div><div><strong>Nitin Kapoor</strong><span>Founder &amp; Director</span></div></div>
          <div className={styles.heroActions}><PageLink href="/learning" className={styles.primary}>Explore our learning ↗</PageLink><PageLink href="/services" className={styles.secondary}>See what we do</PageLink></div>
        </div>
        <div className={styles.heroArt}><Image src="/images/about/netcoder-creative.webp" alt="Creative work representing Netcoder Technology" width={800} height={987} priority sizes="(max-width: 760px) 90vw, 42vw" /><span className={styles.artCaption}>Learn · Create · Build</span></div>
      </section>

      <AboutNetcoderSection />

      <section className={styles.work} aria-labelledby="work-title">
        <div className={styles.workIntro}><p className={styles.eyebrow}>What we do</p><h2 id="work-title">We turn curiosity into skills and ideas into <em>digital work</em></h2><p>Since 2016, we’ve helped learners grow through practical training and supported businesses with the tools they need to connect online.</p></div>
        <div className={styles.workGrid}>
          <article><span>01 / LEARN</span><h3>Practical education</h3><p>Courses in technology, design and digital marketing, taught through guided lessons, projects and mentor feedback.</p><Link href="/courses">Explore courses ↗</Link></article>
          <article><span>02 / CREATE</span><h3>Digital services</h3><p>Websites, branding, design and digital marketing support for businesses building their presence online.</p><Link href="/services">Explore our services ↗</Link></article>
          <article><span>03 / GROW</span><h3>Based in Dharamshala</h3><p>Our campus is in Himachal Pradesh, and online learning lets us work with learners beyond our local community.</p><Link href="/contact">Meet the team ↗</Link></article>
        </div>
      </section>

      <WhyNetcoderSection />

      <section className={styles.courses} aria-labelledby="courses-title">
        <div className={styles.coursesHead}><div><p className={styles.eyebrow}>Learn with Netcoder</p><h2 id="courses-title">Our top rated courses</h2></div><p>Choose a path, learn by doing, and build skills for your next step.</p></div>
        <div className={styles.courseGrid}>{courses.map(({ Icon, ...course }) => <Link href={course.href} className={styles.courseCard} key={course.title}><div className={styles.courseLogo}><Icon className={styles.courseIcon} /></div><div className={styles.courseCopy}><h3>{course.title}</h3><p>{course.description}</p></div></Link>)}</div>
        <PageLink href="/courses" className={styles.allCourses}>Explore all courses ↗</PageLink>
      </section>

      <section className={styles.placementsHeading}><p className={styles.eyebrow}>Beyond the classroom</p><h2>Student placements</h2><p>Where our students <em>build their careers.</em></p></section>
      <PlacedStudentsSection />
      <LearnerStories />
    </div>
  );
}
