"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PageLink as Link } from "@/components/layout/PageTransition";
import type { RemoteBlogPost } from "@/repositories/ContentRepository";
import { contentService } from "@/services/ContentService";
import styles from "./blogs.module.css";

const FALLBACK_BLOGS: RemoteBlogPost[] = [
  {
    id: 101,
    title: "Full Stack + AI Web Development Course: Fees, Salary & Career Roadmap",
    slug: "full-stack-ai-skills-first-tech-job",
    category: "Web Dev",
    read_time: "6 min read",
    excerpt:
      "A complete guide to Full Stack + AI engineering in India—covering salary bands, core tech stack, live projects, and how Netcoder prepares freshers for hiring.",
    content:
      "## Why Full Stack + AI Skills Matter in 2026\nModern product teams no longer hire developers who only know static HTML or isolated backend scripts. Companies expect engineers to build complete, production-ready features—from database schema design and secure REST APIs to fast React/Next.js interfaces and AI-assisted workflows.\n\nAt Netcoder Technology, learners train on the exact stack used by high-growth startups: Next.js, TypeScript, Laravel/Node.js, MySQL, and Git-based CI/CD deployments.\n\n## Full Stack Developer Salary in India: What the Numbers Say\nCompensation depends on project complexity, problem-solving ability, and whether you can deploy and debug real applications independently.\n\n| Experience Level | Typical Role | Average Annual Salary |\n| --- | --- | --- |\n| Fresher (0-1 Year) | Junior Full Stack Developer | 3.8 - 6.0 LPA |\n| Mid-Level (1-3 Years) | Software Engineer / Next.js + Laravel | 6.5 - 12.0 LPA |\n| Senior (3-5 Years) | Lead Full Stack / AI Product Engineer | 14.0 - 24.0 LPA |\n\n## What Decides Your Starting Package\n- **Production Portfolio**: Deploying 3+ live projects with real authentication, dashboards, and database relations.\n- **API & Database Mastery**: Writing clean SQL queries, handling pagination, and securing endpoints against IDOR and XSS.\n- **Clean Architecture**: Knowing 3-layer separation (Repository, Service, Controller) and TypeScript.\n\n## Core Skills Covered in the Program\n- Responsive UI Engineering with React, Next.js & CSS Modules\n- Backend API Development with Laravel, Sanctum Auth & MySQL\n- State Management, Forms, File Uploads & Real-Time Chat Workflows\n- Cloud Deployment on Vercel, Cloudways & GitHub Actions\n\n## Why Learn Full Stack at Netcoder Academy\nUnlike recorded-only courses, Netcoder mentors review your code line by line every week. You work on real ERP, CRM, and team-collaboration modules, participate in mock technical interviews, and graduate with a verified portfolio ready for hiring managers.",
    cover_image_url: "/images/course-art/web-development.png",
    author_name: "Netcoder Editorial",
    published_at: null,
  },
  {
    id: 102,
    title: "Data Analytics & SQL Career Guide: Projects, Salaries & Interview Prep",
    slug: "first-sql-project-loan-register",
    category: "SQL",
    read_time: "5 min read",
    excerpt:
      "Turn raw tables into executive insights using SQL GROUP BY, JOINs, Python, and Power BI dashboards.",
    content:
      "## Why Every Company Needs Data Analysts\nEvery business—from edtech and healthcare to e-commerce—generates thousands of daily transactions. Data analysts turn those raw logs into clear revenue, retention, and operational decisions.\n\n## Data Analyst Salary Benchmarks in India\n| Role | Tools Used | Typical Package |\n| --- | --- | --- |\n| Junior Data Analyst | SQL, Excel, Power BI | 3.5 - 5.5 LPA |\n| Business / Product Analyst | SQL, Python, Looker/Tableau | 6.0 - 11.0 LPA |\n| Senior Analytics Engineer | SQL, dbt, Python, Warehouses | 12.0 - 20.0 LPA |\n\n## Your First Practical SQL Project\nStart with a **loans** or **enrollments** table where every row records an item, student, amount, and date. Use **GROUP BY** and **COUNT(*)** to find top-performing categories, then layer **SUM()** and date filters to build monthly revenue reports.\n\n## Essential Skills to Master\n- Writing clean SELECT, JOIN, CTE, and Window Functions in MySQL/PostgreSQL\n- Data cleaning and exploratory analysis with Python (Pandas)\n- Interactive KPI dashboards in Power BI and Excel",
    cover_image_url: "/images/courses/sql.png",
    author_name: "Data Mentors Team",
    published_at: null,
  },
  {
    id: 103,
    title: "UI/UX Design Courses, Career Scope & Portfolio Roadmap for 2026",
    slug: "ui-ux-design-systems-figma-to-production",
    category: "UI/UX",
    read_time: "6 min read",
    excerpt:
      "Explore UI/UX designer salaries, Figma design system workflows, and how to build a recruiter-ready Behance & Dribbble portfolio.",
    content:
      "## UI/UX Designer Salary & Demand\nGreat digital products succeed because of intuitive user flows and clean visual hierarchy. Companies actively hire UI/UX designers who can research user pain points and ship scalable Figma design systems.\n\n| Experience Tier | Primary Focus | Average Package |\n| --- | --- | --- |\n| Junior UI/UX Designer | Wireframes, Mobile & Web UI | 3.6 - 5.8 LPA |\n| Product Designer (2-4 Yrs) | Design Systems & UX Research | 7.5 - 14.0 LPA |\n| Lead Product Designer | Strategy, Audits & Mentorship | 15.0 - 26.0 LPA |\n\n## What Makes a Strong Design Portfolio\n- Show **problem → research → wireframes → final UI** case studies, not just pretty screens.\n- Build reusable Figma components with Auto Layout, spacing tokens, and accessible color contrast.\n- Include both a mobile app case study and a SaaS web dashboard case study.\n\n## Tools You Will Master at Netcoder\n- Figma (Auto Layout, Variants, Interactive Prototyping)\n- Design Tokens, Typography Pairing & Color Psychology\n- Developer Handoff & Responsive Breakpoints",
    cover_image_url: "/images/course-art/design-studio.png",
    author_name: "Design Studio",
    published_at: null,
  },
  {
    id: 104,
    title: "Cyber Security & Ethical Hacking: Skills, Tools & Job Opportunities",
    slug: "cyber-security-fundamentals-web-developers",
    category: "Cyber Security",
    read_time: "5 min read",
    excerpt:
      "Understand OWASP Top 10, network defense, penetration testing, and how to start a career in Cyber Security.",
    content:
      "## Why Cyber Security Careers Are Growing Rapidly\nAs businesses move payments, attendance, and customer data to cloud APIs, securing infrastructure against breaches has become a top boardroom priority.\n\n## Key Cyber Security Roles\n| Role | Core Responsibilities | Salary Range |\n| --- | --- | --- |\n| SOC Analyst | Monitoring logs, alerts & incident triage | 4.0 - 7.0 LPA |\n| Penetration Tester | Vulnerability scanning & ethical hacking | 6.0 - 12.0 LPA |\n| Security Engineer | Cloud hardening, IAM & API security | 10.0 - 20.0 LPA |\n\n## Core Topics Covered\n- Linux Networking, TCP/IP, Firewalls & Packet Analysis\n- OWASP Top 10 (SQL Injection, XSS, IDOR, Broken Auth)\n- Secure API Hardening, Rate Limiting & Audit Logging",
    cover_image_url: "/images/course-art/programming.png",
    author_name: "Security Lab",
    published_at: null,
  },
  {
    id: 105,
    title: "Digital Marketing, Performance Ads & SEO Strategy Guide",
    slug: "performance-seo-content-funnels",
    category: "Digital Marketing",
    read_time: "5 min read",
    excerpt:
      "Learn how technical SEO, Meta/Google performance ads, and conversion analytics drive measurable business growth.",
    content:
      "## Modern Digital Marketing Beyond Social Posts\nBrands hire growth marketers who understand funnel math—cost per click, landing page conversion rates, and return on ad spend (ROAS).\n\n## Career Paths in Digital Marketing\n| Specialization | Focus Area | Typical Package |\n| --- | --- | --- |\n| SEO Specialist | Technical SEO, Keyword Strategy | 3.2 - 6.0 LPA |\n| Performance Marketer | Meta Ads, Google Ads, Funnels | 4.5 - 9.5 LPA |\n| Growth Manager | Full-Funnel Analytics & Retention | 9.0 - 18.0 LPA |\n\n## Practical Skills You Build\n- On-page, Off-page & Technical SEO Audits\n- Live Meta Ads & Google Search Campaign Setup\n- GA4 Event Tracking & Conversion Optimization",
    cover_image_url: "/images/course-art/digital-marketing.png",
    author_name: "Growth Team",
    published_at: null,
  },
  {
    id: 106,
    title: "Inside Netcoder Dharamshala: Live Projects, Mentorship & Placements",
    slug: "inside-netcoder-dharamshala-live-projects",
    category: "Career",
    read_time: "5 min read",
    excerpt:
      "See how daily mentor code reviews, real client briefs, and mock interviews help students land tech jobs from Himachal and across India.",
    content:
      "## Classroom + Real Studio Environment\nTheoretical slides never prepare you for production bugs or client deadlines. At Netcoder Technology Dharamshala (and our live online cohorts), every week centers around building real software and design deliverables.\n\n## How Our Placement Process Works\n- **Weekly Mentor Reviews**: 1-on-1 feedback on code quality, UI polish, and Git commits.\n- **Portfolio & Resume Polish**: Presenting your work clearly with live hosted URLs.\n- **Mock HR & Technical Rounds**: Practicing system design, SQL, React, and behavioral questions.\n\n## Choosing the Right Batch\nWhether you prefer **On-Campus classroom mentorship** in Dharamshala or **Live Online interactive sessions**, you get identical curriculum depth, project reviews, and LMS access.",
    cover_image_url: "/images/academy/classroom-session.webp",
    author_name: "Netcoder Campus",
    published_at: null,
  },
];

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={idx}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

interface ContentBlock {
  type: "heading" | "paragraph" | "list" | "table";
  id?: string;
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

function parseFormattedContent(raw: string): { blocks: ContentBlock[]; headings: Array<{ id: string; text: string }> } {
  const lines = raw.split(/\r?\n/);
  const blocks: ContentBlock[] = [];
  const headings: Array<{ id: string; text: string }> = [];
  let i = 0;
  let sectionIdx = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith("## ") || line.startsWith("### ")) {
      sectionIdx++;
      const text = line.replace(/^#{2,3}\s+/, "").trim();
      const id = `blog-sec-${sectionIdx}`;
      headings.push({ id, text });
      blocks.push({ type: "heading", id, text });
      i++;
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    if (line.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().includes("---")) {
      const parseRow = (r: string) =>
        r
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i].trim()));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("* ") &&
      !lines[i].trim().startsWith("|")
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return { blocks, headings };
}

export default function BlogsClient() {
  const [posts, setPosts] = useState<RemoteBlogPost[]>(FALLBACK_BLOGS);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<RemoteBlogPost | null>(null);
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("blog-overview");
  const [reaction, setReaction] = useState<string | null>(null);
  const [sidebarQuery, setSidebarQuery] = useState("");

  useEffect(() => {
    let active = true;
    void contentService.getBlogs().then((rows) => {
      if (active && rows.length > 0) {
        setPosts(rows);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  const openPost = (post: RemoteBlogPost) => {
    setSelectedPost(post);
    setCopied(false);
    setOpenFaqIdx(0);
    setReadProgress(0);
    setReaction(null);
    setActiveSectionId("blog-overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!selectedPost) return;

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-toc-target]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", updateProgress);
      observer.disconnect();
    };
  }, [selectedPost]);

  if (selectedPost) {
    const currentIdx = posts.findIndex((p) => p.id === selectedPost.id);
    const prevPost = currentIdx > 0 ? posts[currentIdx - 1] : null;
    const nextPost = currentIdx >= 0 && currentIdx < posts.length - 1 ? posts[currentIdx + 1] : null;
    const relatedPosts = posts.filter((p) => p.id !== selectedPost.id).slice(0, 3);
    const { blocks, headings } = parseFormattedContent(selectedPost.content);
    const faqs =
      selectedPost.faqs && selectedPost.faqs.length > 0
        ? selectedPost.faqs
        : [
            {
              question: `Who can join the ${selectedPost.category} program at Netcoder?`,
              answer:
                "Students, fresh graduates, and working professionals from any background can join. We start from fundamentals and build up to live production projects.",
            },
            {
              question: "Are both On-Campus (Dharamshala) and Online batches available?",
              answer:
                "Yes! You can attend hands-on classroom sessions at our Dharamshala campus or join live interactive online batches.",
            },
            {
              question: "Does Netcoder provide portfolio & placement assistance?",
              answer:
                "Every learner builds real-world projects, gets resume + GitHub reviews, and receives mock interviews and placement referrals.",
            },
          ];

    return (
      <div className={styles.articleView}>
        <div className={styles.readProgressTrack} aria-hidden="true">
          <div className={styles.readProgressFill} style={{ width: `${readProgress}%` }} />
        </div>

        <button
          type="button"
          className={styles.backBtn}
          onClick={() => {
            setSelectedPost(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          ← Back to all blogs
        </button>

        {/* Centered Editorial Header Above Hero Cover */}
        <header className={styles.editorialTopHeader} id="blog-overview" data-toc-target>
          <span className={styles.editorialCatPill}>{selectedPost.category}</span>
          <h2>{selectedPost.title}</h2>
          <div className={styles.editorialByline}>
            <span className={styles.editorialAvatar}>
              {selectedPost.author_name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </span>
            <span>{selectedPost.author_name}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.read_time}</span>
          </div>
          <div className={styles.editorialSharePills}>
            <button
              type="button"
              className={styles.shareBtn}
              onClick={() => {
                void navigator.clipboard?.writeText(window.location.href);
                setCopied(true);
              }}
            >
              {copied ? "Copied Link ✓" : "Copy Link"}
            </button>
            <Link href="/courses" className={styles.shareBtn}>
              Explore Courses
            </Link>
          </div>
        </header>

        {/* Wide Rounded Hero Cover */}
        <figure className={styles.heroBannerWide}>
          <img
            src={selectedPost.cover_image_url || "/images/course-art/web-development.png"}
            alt={selectedPost.title}
          />
        </figure>

        {/* Clean 3-Column Body: Left Sticky TOC | Center Reading Flow | Right Search & Topics */}
        <div className={styles.editorialBodyGrid}>
          <aside className={styles.tocRail} aria-label="In this article">
            <h3 className={styles.tocTitle}>IN THIS ARTICLE</h3>
            <nav className={styles.tocList}>
              <button
                type="button"
                className={`${styles.tocLink}${activeSectionId === "blog-overview" ? ` ${styles.tocLinkActive}` : ""}`}
                onClick={() => document.getElementById("blog-overview")?.scrollIntoView({ behavior: "smooth" })}
              >
                Introduction
              </button>
              {headings.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={`${styles.tocLink}${activeSectionId === h.id ? ` ${styles.tocLinkActive}` : ""}`}
                  onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })}
                >
                  {h.text}
                </button>
              ))}
              <button
                type="button"
                className={`${styles.tocLink}${activeSectionId === "blog-faqs" ? ` ${styles.tocLinkActive}` : ""}`}
                onClick={() => document.getElementById("blog-faqs")?.scrollIntoView({ behavior: "smooth" })}
              >
                FAQs
              </button>
            </nav>
          </aside>

          <article className={styles.editorialCenter}>
            {selectedPost.excerpt && (
              <div className={styles.summaryCallout}>
                <p>{selectedPost.excerpt}</p>
              </div>
            )}

            <div className={styles.articleContent}>
              {blocks.map((block, idx) => {
                if (block.type === "heading") {
                  return (
                    <h3 key={idx} id={block.id} data-toc-target className={styles.sectionHeading}>
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "list" && block.items) {
                  return (
                    <ul key={idx} className={styles.formattedList}>
                      {block.items.map((item, liIdx) => (
                        <li key={liIdx}>{renderInlineBold(item)}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "table" && block.headers && block.rows) {
                  return (
                    <div key={idx} className={styles.tableWrap}>
                      <table className={styles.formattedTable}>
                        <thead>
                          <tr>
                            {block.headers.map((h, hIdx) => (
                              <th key={hIdx}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{renderInlineBold(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return <p key={idx}>{renderInlineBold(block.text || "")}</p>;
              })}
            </div>

            {/* Inline CTA Strip */}
            <div className={styles.inlineCtaBanner}>
              <span>Learn with Netcoder Mentors — On-Campus &amp; Live Online Batches</span>
              <Link href="/contact">Book Free Demo →</Link>
            </div>

            {/* FAQs Accordion */}
            <section className={styles.faqSection} id="blog-faqs" data-toc-target aria-label="Frequently Asked Questions">
              <h3 className={styles.faqHeading}>FAQs</h3>
              <div className={styles.faqList}>
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} className={styles.faqItem}>
                      <button
                        type="button"
                        className={styles.faqQuestion}
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{faq.question}</span>
                        <strong>{isOpen ? "−" : "+"}</strong>
                      </button>
                      {isOpen && <p className={styles.faqAnswer}>{faq.answer}</p>}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Emoji Reaction Bar */}
            <div className={styles.reactionBar}>
              <p>Did you find this article helpful?</p>
              <div className={styles.reactionBtns}>
                {[
                  { key: "love", emoji: "🤩", base: 24 },
                  { key: "like", emoji: "👍", base: 18 },
                  { key: "idea", emoji: "💡", base: 12 },
                  { key: "hmm", emoji: "🤔", base: 3 },
                ].map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    className={`${styles.reactionBtn}${reaction === r.key ? ` ${styles.reactionBtnActive}` : ""}`}
                    onClick={() => setReaction(reaction === r.key ? null : r.key)}
                  >
                    <span>{r.emoji}</span>
                    <small>{r.base + (reaction === r.key ? 1 : 0)}</small>
                  </button>
                ))}
              </div>
            </div>

            {/* Previous / Next Navigation */}
            {(prevPost || nextPost) && (
              <div className={styles.prevNext}>
                {prevPost ? (
                  <button type="button" className={styles.prevNextBtn} onClick={() => openPost(prevPost)}>
                    <span>← Previous Article</span>
                    <strong>{prevPost.title}</strong>
                  </button>
                ) : (
                  <div />
                )}
                {nextPost ? (
                  <button
                    type="button"
                    className={styles.prevNextBtn}
                    style={{ textAlign: "right" }}
                    onClick={() => openPost(nextPost)}
                  >
                    <span>Next Article →</span>
                    <strong>{nextPost.title}</strong>
                  </button>
                ) : (
                  <div />
                )}
              </div>
            )}
          </article>

          <aside className={styles.rightRail} aria-label="Topics and search">
            <div className={styles.railSearchWrap}>
              <input
                type="search"
                className={styles.railSearch}
                placeholder="Search articles..."
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && sidebarQuery.trim()) {
                    const match = posts.find(
                      (p) =>
                        p.title.toLowerCase().includes(sidebarQuery.trim().toLowerCase()) ||
                        p.category.toLowerCase().includes(sidebarQuery.trim().toLowerCase()),
                    );
                    if (match) openPost(match);
                  }
                }}
              />
            </div>

            <div className={styles.railTopics}>
              <h3 className={styles.tocTitle}>POPULAR TOPICS</h3>
              <div className={styles.topicTagList}>
                {categories
                  .filter((c) => c !== "All")
                  .map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={styles.topicTag}
                      onClick={() => {
                        setActiveCategory(cat);
                        setSelectedPost(null);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      {cat}
                    </button>
                  ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Articles Soft Band */}
        {relatedPosts.length > 0 && (
          <section className={styles.similarBand}>
            <h3 className={styles.relatedHeading}>Similar articles</h3>
            <div className={styles.grid}>
              {relatedPosts.map((rel) => (
                <article key={rel.id} className={styles.card} onClick={() => openPost(rel)}>
                  <div className={styles.cardMedia}>
                    <img
                      src={rel.cover_image_url || "/images/course-art/web-development.png"}
                      alt={rel.title}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardCategory}>{rel.category}</span>
                      <span>{rel.read_time}</span>
                    </div>
                    <h2 className={styles.cardTitle}>{rel.title}</h2>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardAuthor}>{rel.author_name}</span>
                      <span className={styles.cardRead}>Read Article →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Blog categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`${styles.filterBtn}${activeCategory === cat ? ` ${styles.filterBtnActive}` : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredPosts.map((post) => (
          <article key={post.id} className={styles.card} onClick={() => openPost(post)}>
            <div className={styles.cardMedia}>
              <img
                src={post.cover_image_url || "/images/course-art/web-development.png"}
                alt={post.title}
                loading="lazy"
              />
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMeta}>
                <span className={styles.cardCategory}>{post.category}</span>
                <span>{post.read_time}</span>
              </div>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardExcerpt}>
                {post.excerpt || post.content.slice(0, 140)}
              </p>
              <div className={styles.cardFooter}>
                <span className={styles.cardAuthor}>{post.author_name}</span>
                <span className={styles.cardRead}>Read Article →</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
