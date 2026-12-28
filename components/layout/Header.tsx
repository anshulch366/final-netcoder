"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Navigation from "./Navigation";
import Announcement3 from "@/components/ui/announcement-3";

const navItems = [
  { id: "campus", label: "On-Campus Courses" },
  { id: "online", label: "Online Courses" },
] as const;

const courseCategories = [
  { id: "design", title: "Design & Multimedia", description: "Interfaces, brands, and animation.", links: [["Graphic Designing", "/foundation-graphic"], ["UI & UX Design", "/ui-ux"], ["Motion Graphics", "/motion-graphics"], ["Digital Content Creator", "/digital-content-creator"], ["Web Designing", "/web-designing"], ["2D/3D Animation", "/animation"], ["Graphics & Web Designing", "/graphic-and-web-designing"], ["Auto CAD", "/autocad"]] },
  { id: "web", title: "Web & Software", description: "Websites, apps, and software.", links: [["Web Development", "/web-development"], ["Full Stack Development", "/fullstack-web-development"], ["MERN Stack", "/fullstack-web-development"], ["MEAN Stack", "/mean-stack"], ["PHP Training", "/php-training"], ["WordPress", "/wordpress"]] },
  { id: "professional", title: "Professional Training", description: "Data, analytics, and security.", links: [["Data Science & Business Analytics", "/business-analytics"], ["Data Science & Machine Learning", "/data-science-machine-learning"], ["Data Analytics", "/data-analytics"], ["Complete Cyber Security Course", "/cyber-security"], ["Ethical Hacking", "/ethical-hacking"], ["Software Engineering With Python", "/software-engineering"]] },
  { id: "marketing", title: "Digital Marketing", description: "Search and social campaigns.", links: [["Digital Marketing", "/digital-marketing"], ["Social Media Marketing", "/social-media-marketing"], ["SEO Course", "/seo-course"], ["AEO & GEO", "/aeo-geo"]] },
  { id: "additional", title: "More Programs", description: "Systems, algorithms, DevOps, and AI.", links: [["System Design & Operating Systems", "/system-design"], ["Algorithm & Data Structures In Python", "/data-structures"], ["DevOps Course", "/devops-course"], ["Generative AI", "/generative-ai"]] },
] as const;

const courseIcons = {
  "Graphic Designing": <><path d="m3 21 3-11 8-5 5 5-5 8-11 3Zm0 0 7-7M14 5l2-3 6 6-3 2" /><circle cx="11" cy="13" r="1.5" /></>,
  "Web Designing": <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 9h20M6 6.5h1M5 13h5m-5 3h9" /></>,
  "UI & UX Design": <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 8h18M9 8v13" /></>,
  "2D/3D Animation": <path d="m2 7 10-5 10 5-10 5L2 7Zm5 3-5 2 10 5 10-5-5-2M7 15l-5 2 10 5 10-5-5-2" />,
  "Motion Graphics": <><path d="m10 5 11 7-11 7V5Z" /><path d="M3 8h4m-6 4h6m-4 4h4" /></>,
  "Graphics & Web Designing": <><rect x="2" y="3" width="20" height="15" rx="2" /><path d="m3 16 6-6 4 4 3-3 5 5M12 18v3m-5 0h10" /><circle cx="16" cy="7" r="1" /></>,
  "Digital Content Creator": <><rect x="2" y="3" width="20" height="18" rx="3" /><path d="M2 8h20M2 16h20M7 3v5m10-5v5M7 16v5m10-5v5" /></>,
  "Auto CAD": <><rect x="3" y="3" width="12" height="12" rx="2" /><rect x="9" y="9" width="12" height="12" rx="2" /></>,
  "Web Development": <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />,
  "Full Stack Development": <path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5" />,
  "MERN Stack": <path d="M5 20C2 10 9 4 19 3c1 11-3 17-14 17Zm0 0L16 7" />,
  "MEAN Stack": <path d="m12 2 9 4-2 13-7 3-7-3L3 6Zm-4 14 4-9 4 9m-6-3h4" />,
  "PHP Training": <path d="M3 4h18v16H3Zm0 5h18m-15 4 3 2-3 2m6 0h4" />,
  "WordPress": <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM5 8l3 9 4-9 3 9 4-9" />,
  "Data Science & Business Analytics": <path d="M3 3v18h18M7 17v-4m5 4V9m5 8V6" />,
  "Data Science & Machine Learning": <path d="M6 6h12v12H6Zm3 3h6v6H9ZM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />,
  "Data Analytics": <path d="M3 4v16h18M6 15l5-6 4 3 6-7" />,
  "Complete Cyber Security Course": <path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5Zm-4 10 3 3 5-6" />,
  "Ethical Hacking": <path d="M3 4h18v16H3Zm4 5 3 3-3 3m6 0h4" />,
  "Software Engineering With Python": <path d="M2 4h20v13H2Zm6 17h8m-4-4v4M9 8l-3 3 3 3m6-6 3 3-3 3" />,
  "Digital Marketing": <path d="M3 9h5l12-5v15L8 14H3Zm5 5 2 7H6l-2-7" />,
  "Social Media Marketing": <path d="M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm13-7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 11l7-5m-7 7 7 5" />,
  "SEO Course": <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M6 12l3-4 3 2" />,
  "AEO & GEO": <><circle cx="11" cy="11" r="8" /><path d="m17 17 4 4M7 11h8m-4-4v8" /></>,
  "System Design & Operating Systems": <path d="M8 2h8v6H8Zm4 6v5M5 16v-3h14v3M2 16h6v5H2Zm14 0h6v5h-6Z" />,
  "Algorithm & Data Structures In Python": <path d="M3 3h6v6H3Zm12 12h6v6h-6ZM6 9v9h9M9 6h9v9" />,
  "DevOps Course": <path d="M12 12C8 5 2 5 2 12s6 7 10 0 10-7 10 0-6 7-10 0Z" />,
  "Generative AI": <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="m12 6 1.4 4.6L18 12l-4.6 1.4L12 18l-1.4-4.6L6 12l4.6-1.4L12 6Z" /></>,
  "Full Stack & Apps": <path d="M2 4h16v6M2 4v13h9m-7 4h6m3-11h8v12h-8Zm3 9h2" />,
  "Data Science": <path d="M3 6c0-5 18-5 18 0s-18 5-18 0Zm0 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0" />,
};
const onlineLinks = [
  ["Full Stack & Apps", "/web-app-online"],
  ["Digital Marketing", "/digital-marketing-online"],
  ["Data Science", "/data-science-online"],
  ["Data Analytics", "/data-analytics-online"],
  ["Ethical Hacking", "/ethical-hacking-online"],
] as const;

const courseDescriptions: Record<keyof typeof courseIcons, string> = {
  "Graphic Designing": "Create visuals, layouts, and brand assets.",
  "Web Designing": "Design engaging websites and page layouts.",
  "UI & UX Design": "Build clear, user-friendly digital experiences.",
  "2D/3D Animation": "Bring characters and ideas to life.",
  "Motion Graphics": "Create animated visuals for video and media.",
  "Graphics & Web Designing": "Combine graphic design with website skills.",
  "Digital Content Creator": "Make content for digital platforms.",
  "Auto CAD": "Create accurate technical drawings and models.",
  "Web Development": "Build and maintain modern websites.",
  "Full Stack Development": "Create complete web apps from front to back.",
  "MERN Stack": "Build web apps with MongoDB, Express, React, and Node.",
  "MEAN Stack": "Build web apps with MongoDB, Express, Angular, and Node.",
  "PHP Training": "Develop dynamic websites with PHP.",
  "WordPress": "Create and manage websites with WordPress.",
  "Data Science & Business Analytics": "Turn business data into useful insights.",
  "Data Science & Machine Learning": "Explore data and build predictive models.",
  "Data Analytics": "Find patterns and insights in data.",
  "Complete Cyber Security Course": "Learn to protect systems and information.",
  "Ethical Hacking": "Find security weaknesses with ethical methods.",
  "Software Engineering With Python": "Build software using Python fundamentals.",
  "Digital Marketing": "Plan campaigns across search and social media.",
  "Social Media Marketing": "Grow brands and audiences on social platforms.",
  "SEO Course": "Improve website visibility in search results.",
  "AEO & GEO": "Optimize content for AI answers and search experiences.",
  "System Design & Operating Systems": "Learn how systems work and scale.",
  "Algorithm & Data Structures In Python": "Solve problems with core coding techniques.",
  "DevOps Course": "Learn tools for delivery, automation, and operations.",
  "Generative AI": "Explore AI models, prompting, and practical applications.",
  "Full Stack & Apps": "Build web applications from start to finish.",
  "Data Science": "Use data to answer real-world questions.",
};

function CourseMenuGroup({ title, links }: {
  title: string;
  links: readonly (readonly [keyof typeof courseIcons, string])[];
}) {
  return (
    <section className="imported-menu-group" aria-live="polite">
      <h3>{title}</h3>
      <div className="imported-menu-links">{links.map(([label, href]) => (
        <Link key={label} href={href}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {courseIcons[label]}
          </svg>
          <span className="imported-menu-link-copy"><strong>{label}</strong><small>{courseDescriptions[label]}</small></span>
        </Link>
      ))}</div>
    </section>
  );
}

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<(typeof navItems)[number]["id"] | null>(null);
  const [activeCategory, setActiveCategory] = useState<(typeof courseCategories)[number]["id"]>("design");
  const [isScrolled, setIsScrolled] = useState(false);
  const category = courseCategories.find((item) => item.id === activeCategory) ?? courseCategories[0];

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return <header className={`imported-header${isScrolled ? " is-scrolled" : ""}`} onMouseLeave={() => setActiveMenu(null)}>
    <Announcement3 />
    <div className="imported-header-inner">
      <Link href="/" className="imported-brand" aria-label="Netcoder Technology home"><Image src="/site-assets/images/logo.webp" alt="Netcoder Technology" width={220} height={80} priority /></Link>
      <nav className="imported-primary-nav" aria-label="Primary navigation">
        {navItems.map(({ id, label }) => <button key={id} type="button" className="imported-nav-toggle" aria-expanded={activeMenu === id} aria-controls="course-mega-menu" onMouseEnter={() => { setActiveCategory("design"); setActiveMenu(id); }} onFocus={() => { setActiveCategory("design"); setActiveMenu(id); }} onClick={() => { setActiveCategory("design"); setActiveMenu(activeMenu === id ? null : id); }}>
          {label}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
        </button>)}
        <Link href="/services">Services</Link><Link href="/blogs">Blogs</Link>
      </nav>
      <div className="imported-header-actions"><a className="imported-phone" href="tel:+919816732055"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.6Z" /></svg><span>+91 98167 32055</span></a><Link className="imported-contact" href="/contact">Let&apos;s talk <span aria-hidden="true">→</span></Link><Navigation /></div>
    </div>
    {activeMenu === "online" ? <div id="course-mega-menu" className="imported-mega-shell">
      <div className="imported-mega-content">
        <div className="imported-mega-rail">
          <p className="imported-mega-label">Course categories</p>
          <button type="button" className="imported-mega-category is-active" aria-current="true"><span className="imported-mega-category-copy"><strong>Online Programs</strong><small>Self-paced lessons you can follow from anywhere.</small></span><span className="imported-mega-category-arrow"><b aria-hidden="true">&rarr;</b></span></button>
        </div>
        <div className="imported-mega-main">
          <CourseMenuGroup title="Online Programs" links={onlineLinks} />
        </div>
      </div>
    </div> : activeMenu === "campus" && <div id="course-mega-menu" className="imported-mega-shell">
        <div className="imported-mega-content">
        <div className="imported-mega-rail">
          <p className="imported-mega-label">Course categories</p>
          {courseCategories.map((item) => <button key={item.id} type="button" className={`imported-mega-category${activeCategory === item.id ? " is-active" : ""}`} onMouseEnter={() => setActiveCategory(item.id)} onFocus={() => setActiveCategory(item.id)} onClick={() => setActiveCategory(item.id)}><span className="imported-mega-category-copy"><strong>{item.title}</strong><small>{item.description}</small></span><span className="imported-mega-category-arrow"><b aria-hidden="true">&rarr;</b></span></button>)}
        </div>
        <div className="imported-mega-main">
          <CourseMenuGroup title={category.title} links={category.links} />
        </div>
      </div>
    </div>}
  </header>;
}
