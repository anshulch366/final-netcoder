"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import styles from "@/app/home.module.css";

const courseCategories = [
  "Design & Multimedia",
  "CMS & Web Technologies",
  "Professional Training",
  "Digital Marketing",
  "Additional Courses",
] as const;

type Category = (typeof courseCategories)[number];
const categories = ["Popular", ...courseCategories] as const;
type SelectedCategory = (typeof categories)[number];

const courses: { title: string; category: Category; description: string; image: string; href: string; duration: string }[] = [
  { title: "Graphic & Web Designing", category: "Design & Multimedia", description: "Create polished visuals, brand identities, and responsive web experiences.", image: "/site-assets/images/courses/graphic-web-designing.webp", href: "/web-designing", duration: "Practical, project-based learning" },
  { title: "2D & 3D Animation", category: "Design & Multimedia", description: "Learn animation fundamentals and bring your creative ideas to life.", image: "/site-assets/images/courses/animation.webp", href: "/animation", duration: "Creative portfolio projects" },
  { title: "Full Stack Web Development", category: "CMS & Web Technologies", description: "Build modern websites and applications from frontend to backend.", image: "/site-assets/images/courses/full-stack.webp", href: "/fullstack-web-development", duration: "Frontend + backend skills" },
  { title: "Web Designing", category: "CMS & Web Technologies", description: "Design responsive websites with strong layout and usability.", image: "/site-assets/images/courses/web-designing.webp", href: "/web-designing", duration: "Hands-on website projects" },
  { title: "Data Analytics", category: "Professional Training", description: "Turn raw data into useful insights with analytics tools and clear reporting.", image: "/site-assets/images/courses/data-analytics.webp", href: "/data-analytics", duration: "Tools + real-world practice" },
  { title: "Cyber Security", category: "Professional Training", description: "Build a foundation in security, safe practices, and protecting systems.", image: "/site-assets/images/courses/cyber-security.webp", href: "/cyber-security", duration: "Guided practical learning" },
  { title: "Digital Marketing", category: "Digital Marketing", description: "Plan campaigns, grow audiences, and measure digital performance.", image: "/site-assets/images/courses/digital-marketing.webp", href: "/digital-marketing", duration: "Campaigns + portfolio work" },
  { title: "SEO & Search Marketing", category: "Digital Marketing", description: "Learn the foundations of search visibility, content, and optimization.", image: "/site-assets/images/courses/seo.webp", href: "/seo-course", duration: "Practice with real examples" },
  { title: "AutoCAD", category: "Additional Courses", description: "Develop drafting skills and create clear technical drawings.", image: "/site-assets/images/courses/autocad.svg", href: "/autocad", duration: "Drawing and design practice" },
  { title: "Data Structures", category: "Additional Courses", description: "Strengthen programming fundamentals and problem-solving skills.", image: "/site-assets/images/courses/data-structures.svg", href: "/data-structures", duration: "Concepts + coding exercises" },
];

export default function CourseExplorerSection() {
  const [activeCategory, setActiveCategory] = useState<SelectedCategory>(categories[0]);
  const railRef = useRef<HTMLDivElement>(null);
  const visibleCourses = activeCategory === "Popular" ? courses.slice(0, 6) : courses.filter((course) => course.category === activeCategory);

  function moveRail(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(`[data-course-card]`);
    rail.scrollBy({ left: direction * ((card?.offsetWidth ?? rail.clientWidth) + 20), behavior: "smooth" });
  }

  return (
    <section className={styles.courseExplorerSection} aria-labelledby="course-explorer-title" data-scroll-reveal>
      <div className={styles.container}>
        <header className={styles.courseExplorerHeader}>
          <div>
            <span className={styles.referenceHeroEyebrow}>Find your next skill</span>
            <h2 id="course-explorer-title">Explore all our courses</h2>
            <p>Choose a learning path and start building skills that move you forward.</p>
          </div>
          <Link className={styles.courseExplorerAllLink} href="/courses">View all courses <span aria-hidden="true">↗</span></Link>
        </header>

        <div className={styles.courseExplorerTabs} aria-label="Filter courses by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? styles.courseExplorerTabActive : styles.courseExplorerTab}
              onClick={() => {
                setActiveCategory(category);
                if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.courseExplorerRail} ref={railRef} aria-label={`${activeCategory} courses`}>
          {visibleCourses.map((course) => (
            <Link className={styles.courseExplorerCard} href={course.href} key={course.title} data-course-card>
              <div className={styles.courseExplorerImage}>
                <Image src={course.image} alt="" fill sizes="(max-width: 380px) 88vw, (max-width: 680px) 84vw, (max-width: 980px) 44vw, 30vw" />
                <span className={styles.courseExplorerImageLabel}>{course.category}</span>
              </div>
              <div className={styles.courseExplorerCardBody}>
                <span className={styles.courseExplorerKicker}>Netcoder learning path</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className={styles.courseExplorerCardFoot}>
                  <span>{course.duration}</span>
                  <span className={styles.courseExplorerArrow} aria-hidden="true">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.courseExplorerControls}>
          <span className={styles.courseExplorerHint}>Scroll to explore more courses</span>
          <div>
            <button type="button" onClick={() => moveRail(-1)} aria-label="Scroll courses left">←</button>
            <button type="button" onClick={() => moveRail(1)} aria-label="Scroll courses right">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
