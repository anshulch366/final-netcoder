"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { PageLink as Link } from "@/components/layout/PageTransition";
import type { RemoteBlogPost } from "@/repositories/ContentRepository";
import { contentService } from "@/services/ContentService";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";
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
    cover_image_url: "/images/course-art/web-development.webp",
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
    cover_image_url: "/images/courses/sql.webp",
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
    cover_image_url: "/images/course-art/design-studio.webp",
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
    cover_image_url: "/images/course-art/programming.webp",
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
    cover_image_url: "/images/course-art/digital-marketing.webp",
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
  type: "heading" | "paragraph" | "list" | "table" | "callout" | "code";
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

    if (line.startsWith("```")) {
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: "code", text: codeLines.join("\n") });
      continue;
    }

    if (line.startsWith("> ")) {
      const calloutLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        calloutLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: "callout", text: calloutLines.join(" ") });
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

export default function BlogsClient({ initialSlug }: { initialSlug?: string } = {}) {
  const router = useRouter();
  const [posts, setPosts] = useState<RemoteBlogPost[]>(FALLBACK_BLOGS);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<RemoteBlogPost | null>(() =>
    initialSlug ? FALLBACK_BLOGS.find((p) => p.slug === initialSlug) ?? null : null,
  );
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>("blog-overview");
  const [reaction, setReaction] = useState<string | null>(null);
  const [sidebarQuery, setSidebarQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "title">("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoProgram, setDemoProgram] = useState("Full Stack with AI Engineering");
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [loadingArticle, setLoadingArticle] = useState<boolean>(Boolean(initialSlug));
  const [navigatingSlug, setNavigatingSlug] = useState<string | null>(null);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("netcoder_saved_blogs");
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setSavedSlugs(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleSaveBlog = (slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        window.localStorage.setItem("netcoder_saved_blogs", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const POSTS_PER_PAGE = 6;

  useEffect(() => {
    let active = true;
    void contentService.getBlogs().then((rows) => {
      if (active && rows.length > 0) {
        setPosts(rows);
        if (initialSlug) {
          const match = rows.find((p) => p.slug === initialSlug);
          if (match) setSelectedPost(match);
        }
      }
    });
    if (initialSlug) {
      setLoadingArticle(true);
      void contentService
        .getBlogBySlug(initialSlug)
        .then((detail) => {
          if (active && detail) {
            setSelectedPost(detail);
          }
        })
        .finally(() => {
          if (active) setLoadingArticle(false);
        });
    } else {
      setLoadingArticle(false);
    }
    return () => {
      active = false;
    };
  }, [initialSlug]);

  useEffect(() => {
    if (!initialSlug) {
      setSelectedPost(null);
      return;
    }
    const match = posts.find((p) => p.slug === initialSlug);
    if (match) setSelectedPost(match);
  }, [initialSlug, posts]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [posts]);

  const POPULAR_TAGS = [
    "web dev",
    "full stack",
    "sql",
    "data analytics",
    "ui/ux",
    "figma",
    "cyber security",
    "digital marketing",
    "seo",
    "career",
  ];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = posts.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const hay = `${p.title} ${p.excerpt || ""} ${p.category} ${p.author_name}`.toLowerCase();
      const qMatch = !q || hay.includes(q);
      const tagMatch = !activeTag || hay.includes(activeTag.toLowerCase());
      return catMatch && qMatch && tagMatch;
    });

    const sorted = [...list];
    if (sortBy === "oldest") {
      sorted.reverse();
    } else if (sortBy === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [posts, activeCategory, searchQuery, activeTag, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, safePage]);

  const latestPosts = useMemo(() => posts.slice(0, 3), [posts]);

  const formatPostDate = (post: RemoteBlogPost): string | null => {
    if (post.published_at) {
      const d = new Date(post.published_at);
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
      }
    }
    return null;
  };

  const formatMetaLine = (post: RemoteBlogPost): string => {
    const dateStr = formatPostDate(post);
    return dateStr ? `${dateStr} · ${post.read_time}` : post.read_time;
  };

  const openPost = (post: RemoteBlogPost) => {
    setNavigatingSlug(post.slug);
    setLoadingArticle(true);
    setSelectedPost(post);
    setCopied(false);
    setOpenFaqIdx(0);
    setReadProgress(0);
    setReaction(null);
    setActiveSectionId("blog-overview");
    if (typeof window !== "undefined") {
      router.push(`/blogs/${post.slug}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.setTimeout(() => {
        setNavigatingSlug(null);
        setLoadingArticle(false);
      }, 280);
    }
  };

  const closePost = () => {
    setSelectedPost(null);
    if (typeof window !== "undefined") {
      router.push("/blogs");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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

  if (navigatingSlug || (initialSlug && !selectedPost && loadingArticle)) {
    return (
      <div className={styles.uArticleWrap} aria-busy="true" aria-label="Loading article">
        <div className={`${styles.skelLine} ${styles.skelBreadcrumb}`} />
        <div className={styles.uHeader}>
          <div className={`${styles.skelLine} ${styles.skelCategory}`} />
          <div className={`${styles.skelLine} ${styles.skelTitle}`} />
          <div className={`${styles.skelLine} ${styles.skelTitleShort}`} />
          <div className={`${styles.skelLine} ${styles.skelSubtitle}`} />
          <div className={styles.skelAuthorRow}>
            <div className={styles.skelAvatar} />
            <div className={styles.skelAuthorMeta}>
              <div className={`${styles.skelLine} ${styles.skelName}`} />
              <div className={`${styles.skelLine} ${styles.skelDate}`} />
            </div>
          </div>
        </div>
        <div className={styles.skelHeroImg} />
        <div className={styles.uBodyGrid}>
          <div className={styles.skelArticleBody}>
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelMid}`} />
            <div className={`${styles.skelLine} ${styles.skelHeading}`} />
            <div className={`${styles.skelLine} ${styles.skelFull}`} />
            <div className={`${styles.skelLine} ${styles.skelShort}`} />
          </div>
          <div className={styles.skelCard} />
        </div>
      </div>
    );
  }

  if (selectedPost) {
    const isSaved = savedSlugs.includes(selectedPost.slug);
    const keepReadingPosts = posts.filter((p) => p.id !== selectedPost.id && p.slug !== selectedPost.slug).slice(0, 3);
    const { blocks } = parseFormattedContent(selectedPost.content);
    const faqs = Array.isArray(selectedPost.faqs) ? selectedPost.faqs.filter((f) => f.question?.trim() && f.answer?.trim()) : [];

    const authorInitials = selectedPost.author_name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const directUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/blogs/${selectedPost.slug}`
        : `/blogs/${selectedPost.slug}`;

    const shareButtons = (
      <div className={styles.uShareIcons}>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(selectedPost.title)}&url=${encodeURIComponent(directUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          title="Share on X"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2H21l-6.56 7.5L22 22h-6.828l-4.78-6.245L4.92 22H2.16l7.015-8.018L2 2h6.999l4.32 5.713L18.244 2Zm-1.2 18h1.89L7.02 3.89H4.99L17.044 20Z" />
          </svg>
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(directUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          title="Share on LinkedIn"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.37 8.22 13.43 9.15 12.98 9.87V8.5H9.62C9.66 9.4 9.62 19.5 9.62 19.5H12.98V13.36C12.98 13.03 13 12.7 13.1 12.46C13.37 11.79 13.98 11.1 15.01 11.1C16.36 11.1 17.06 12.13 17.06 13.63V19.5H20.44V13.02Z" />
          </svg>
        </a>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${selectedPost.title} ${directUrl}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          title="Share on WhatsApp"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </a>
        <button
          type="button"
          aria-label="Copy link"
          title={copied ? "Copied!" : "Copy link"}
          onClick={() => {
            void navigator.clipboard?.writeText(directUrl);
            setCopied(true);
          }}
        >
          {copied ? "✓" : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    );

    return (
      <div className={styles.uArticleWrap}>
        <div className={styles.readProgressTrack} aria-hidden="true">
          <div className={styles.readProgressFill} style={{ width: `${readProgress}%` }} />
        </div>

        {/* Simple Breadcrumb */}
        <nav className={styles.uBreadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={closePost}>Blog</button>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Article</span>
        </nav>

        {/* Clean Left-Aligned Header Above Image */}
        <header className={styles.uHeader} id="blog-overview" data-toc-target>
          <span className={styles.uCategory}>{selectedPost.category}</span>
          <h1 className={styles.uTitle}>{selectedPost.title}</h1>
          {selectedPost.excerpt && <p className={styles.uSubtitle}>{selectedPost.excerpt}</p>}
          <div className={styles.uAuthorRow}>
            <span className={styles.uAvatar}>{authorInitials}</span>
            <div className={styles.uAuthorText}>
              <strong>{selectedPost.author_name}</strong>
              <small>{formatMetaLine(selectedPost)}</small>
            </div>
          </div>
        </header>

        {/* Clean Standalone Rounded Cover Image */}
        <figure className={styles.uHeroFigure}>
          <img
            src={selectedPost.cover_image_url || "/images/course-art/web-development.webp"}
            alt={selectedPost.title}
          />
        </figure>

        {/* 2-Column Reading Flow + Sticky Right Card */}
        <div className={styles.uBodyGrid}>
          <article className={styles.uMain}>
            <div className={styles.uShareBar}>
              <span>Share this article</span>
              {shareButtons}
              <button
                type="button"
                onClick={() => toggleSaveBlog(selectedPost.slug)}
                className={`${styles.uSaveStarBtn}${isSaved ? ` ${styles.uSaveStarBtnActive}` : ""}`}
                aria-pressed={isSaved}
                title={isSaved ? "Saved to bookmarks" : "Save this article"}
              >
                <span aria-hidden="true">{isSaved ? "★" : "☆"}</span>
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>

            <div className={styles.uContent}>
              {blocks.map((block, idx) => {
                if (block.type === "heading") {
                  return (
                    <h2 key={idx} id={block.id} data-toc-target className={styles.uHeading}>
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "callout") {
                  return (
                    <div key={idx} className={styles.uCallout}>
                      <strong>Key Takeaway</strong>
                      <p>{renderInlineBold(block.text || "")}</p>
                    </div>
                  );
                }
                if (block.type === "code") {
                  return (
                    <pre key={idx} className={styles.uCodeBlock}>
                      <code>{block.text}</code>
                    </pre>
                  );
                }
                if (block.type === "list" && block.items) {
                  return (
                    <ul key={idx} className={styles.uList}>
                      {block.items.map((item, liIdx) => (
                        <li key={liIdx}>{renderInlineBold(item)}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "table" && block.headers && block.rows) {
                  return (
                    <div key={idx} className={styles.uTableWrap}>
                      <table className={styles.uTable}>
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

            {/* Real Backend-Driven FAQs */}
            {faqs.length > 0 && (
              <section className={styles.uFaqSection} id="blog-faqs" data-toc-target>
                <h2 className={styles.uHeading}>Frequently Asked Questions</h2>
                <div className={styles.uFaqList}>
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={idx} className={styles.uFaqItem}>
                        <button
                          type="button"
                          className={styles.uFaqQ}
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        >
                          <span>{faq.question}</span>
                          <strong>{isOpen ? "−" : "+"}</strong>
                        </button>
                        {isOpen && <p className={styles.uFaqA}>{faq.answer}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Bottom Share & Author Line */}
            <div className={styles.uBottomShare}>
              <div className={styles.uShareBar}>
                <span>Found this useful? Share it</span>
                {shareButtons}
              </div>
              <p className={styles.uAuthorNote}>
                Written by <strong>{selectedPost.author_name}</strong> at Netcoder Technology. Questions about this article?{" "}
                <Link href="/contact">Ask us</Link>
              </p>
            </div>
          </article>

          {/* Right Sticky Lead Card (Matches Reference Screenshot) */}
          <aside className={styles.uAside} aria-label="Book free demo">
            <div className={styles.uLeadCard}>
              {demoSubmitted ? (
                <div className={styles.uLeadSuccess} role="status">
                  <h3>Request Received!</h3>
                  <p>
                    Thank you, <strong>{demoName}</strong>. Our mentor will call you at{" "}
                    <strong>+91 {demoPhone}</strong> about <strong>{demoProgram}</strong>.
                  </p>
                  <button
                    type="button"
                    className={styles.uLeadReset}
                    onClick={() => {
                      setDemoSubmitted(false);
                      setDemoName("");
                      setDemoPhone("");
                    }}
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <>
                  <h3>Free Counseling &amp; Demo</h3>
                  <p>Get syllabus, fees &amp; batch timings from our mentors.</p>
                  <form
                    className={styles.uLeadForm}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!validateCallbackEnquiry({ name: demoName, phone: demoPhone, program: demoProgram })) return;
                      setDemoSubmitting(true);
                      window.setTimeout(() => {
                        setDemoSubmitting(false);
                        setDemoSubmitted(true);
                      }, 320);
                    }}
                  >
                    <label>
                      <span>Full name</span>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={demoName}
                        onChange={(e) => setDemoName(sanitizeNameInput(e.target.value))}
                      />
                    </label>
                    <label>
                      <span>Phone number</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        required
                        placeholder="9876543210"
                        value={demoPhone}
                        onChange={(e) => setDemoPhone(sanitizePhoneInput(e.target.value))}
                      />
                    </label>
                    <label>
                      <span>Program</span>
                      <select value={demoProgram} onChange={(e) => setDemoProgram(e.target.value)}>
                        <option>Full Stack with AI Engineering</option>
                        <option>Data Science &amp; Analytics</option>
                        <option>Digital Marketing</option>
                        <option>Cyber Security</option>
                        <option>Graphic &amp; UI/UX Design</option>
                      </select>
                    </label>
                    <button type="submit" className={styles.uLeadSubmit} disabled={demoSubmitting}>
                      {demoSubmitting ? "Submitting..." : "Book free demo →"}
                    </button>
                    <small>We reply within one working day. No spam, ever.</small>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>

        {/* Keep Reading Soft Gray Band */}
        {keepReadingPosts.length > 0 && (
          <section className={styles.uKeepSection} aria-label="Keep reading">
            <h2 className={styles.uKeepTitle}>Keep reading</h2>
            <div className={styles.uKeepGrid}>
              {keepReadingPosts.map((rel) => (
                <article
                  key={rel.id}
                  className={styles.uKeepCard}
                  onClick={() => openPost(rel)}
                >
                  <div className={styles.uKeepMedia}>
                    <img
                      src={rel.cover_image_url || "/images/course-art/web-development.webp"}
                      alt={rel.title}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.uKeepBody}>
                    <span className={styles.uKeepCat}>{rel.category}</span>
                    <h3>{rel.title}</h3>
                    <small>
                      {rel.author_name} · {formatMetaLine(rel)}
                    </small>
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
    <div className={styles.editorialContainer}>
      {/* Toolbar: View Toggle, Count, Sort & Pill Search */}
      <div className={styles.editorialToolbar}>
        <div className={styles.toolbarLeft}>
          <div className={styles.viewToggle} role="group" aria-label="Layout view">
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              className={`${styles.viewBtn}${viewMode === "grid" ? ` ${styles.viewBtnActive}` : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" />
                <rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" />
                <rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" />
                <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" />
              </svg>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              className={`${styles.viewBtn}${viewMode === "list" ? ` ${styles.viewBtnActive}` : ""}`}
              onClick={() => setViewMode("list")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="3" width="12" height="2" rx="1" fill="currentColor" />
                <rect x="2" y="7" width="12" height="2" rx="1" fill="currentColor" />
                <rect x="2" y="11" width="12" height="2" rx="1" fill="currentColor" />
              </svg>
            </button>
          </div>

          <span className={styles.resultCount}>
            SHOWING {filteredPosts.length} {filteredPosts.length === 1 ? "RESULT" : "RESULTS"}
          </span>

          <label className={styles.sortWrap}>
            <span>SORT BY</span>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as "latest" | "oldest" | "title");
                setCurrentPage(1);
              }}
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>

        <form
          className={styles.searchPill}
          onSubmit={(e) => {
            e.preventDefault();
            setCurrentPage(1);
          }}
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="SEARCH"
            aria-label="Search blog articles"
          />
          <button type="submit" aria-label="Search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.4" />
              <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        </form>
      </div>

      {/* Main 2-Column Editorial Layout: Left Grid/List + Right Sidebar */}
      <div className={styles.editorialLayout}>
        <main className={styles.editorialMain}>
          {(activeCategory !== "All" || activeTag || searchQuery.trim()) && (
            <div className={styles.activeFilterStrip}>
              <span>Filtered by:</span>
              {activeCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setCurrentPage(1);
                  }}
                >
                  {activeCategory} ×
                </button>
              )}
              {activeTag && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag(null);
                    setCurrentPage(1);
                  }}
                >
                  #{activeTag} ×
                </button>
              )}
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                >
                  &ldquo;{searchQuery.trim()}&rdquo; ×
                </button>
              )}
            </div>
          )}

          {paginatedPosts.length === 0 ? (
            <div className={styles.emptyState}>
              <h3>No matching articles found</h3>
              <p>Try clearing your search or selecting another category from the sidebar.</p>
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => {
                  setActiveCategory("All");
                  setActiveTag(null);
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className={viewMode === "grid" ? styles.edGrid : styles.edList}>
              {paginatedPosts.map((post) => (
                <article
                  key={post.id}
                  className={viewMode === "grid" ? styles.edCard : styles.edCardList}
                  onClick={() => openPost(post)}
                >
                  <div className={styles.edCardMedia}>
                    <img
                      src={post.cover_image_url || "/images/course-art/web-development.webp"}
                      alt={post.title}
                      loading="lazy"
                    />
                    <span className={styles.edCategoryTag}>{post.category}</span>
                  </div>

                  <div className={styles.edCardBody}>
                    <h2 className={styles.edCardTitle}>{post.title}</h2>
                    {viewMode === "list" && (
                      <p className={styles.edCardExcerpt}>
                        {post.excerpt || post.content.slice(0, 150)}
                      </p>
                    )}
                    <p className={styles.edCardMeta}>
                      <span>{formatMetaLine(post)}</span> by{" "}
                      <strong>{post.author_name}</strong>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Clean Numbered Pagination */}
          {totalPages > 1 && (
            <nav className={styles.paginationRow} aria-label="Blog pagination">
              {Array.from({ length: totalPages }, (_, idx) => {
                const page = idx + 1;
                const label = String(page).padStart(2, "0");
                return (
                  <button
                    key={page}
                    type="button"
                    aria-current={safePage === page ? "page" : undefined}
                    className={`${styles.pageNumBtn}${safePage === page ? ` ${styles.pageNumActive}` : ""}`}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 180, behavior: "smooth" });
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>
          )}
        </main>

        {/* Right Sidebar: All Categories, Latest Posts, Popular Tags */}
        <aside className={styles.editorialSidebar} aria-label="Blog sidebar">
          <div className={styles.sideWidget}>
            <h3 className={styles.sideHeading}>ALL CATEGORIES</h3>
            <ul className={styles.catList}>
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      className={`${styles.catBtn}${isActive ? ` ${styles.catBtnActive}` : ""}`}
                      onClick={() => {
                        setActiveCategory(cat);
                        setCurrentPage(1);
                      }}
                    >
                      {isActive && <span className={styles.catArrow} aria-hidden="true">▸</span>}
                      <span>{cat}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.sideWidget}>
            <h3 className={styles.sideHeading}>LATEST POSTS</h3>
            <div className={styles.latestList}>
              {latestPosts.map((lp) => (
                <button
                  key={lp.id}
                  type="button"
                  className={styles.latestItem}
                  onClick={() => openPost(lp)}
                >
                  <img
                    src={lp.cover_image_url || "/images/course-art/web-development.webp"}
                    alt=""
                    loading="lazy"
                  />
                  <div className={styles.latestInfo}>
                    <span className={styles.latestDate}>{formatMetaLine(lp)}</span>
                    <strong>{lp.title}</strong>
                    <span className={styles.latestAuthor}>by {lp.author_name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.sideWidget}>
            <h3 className={styles.sideHeading}>POPULAR TAGS</h3>
            <div className={styles.tagCloud}>
              {POPULAR_TAGS.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    className={`${styles.tagChip}${isActive ? ` ${styles.tagChipActive}` : ""}`}
                    onClick={() => {
                      setActiveTag(isActive ? null : tag);
                      setCurrentPage(1);
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Terracotta / Brand Orange Newsletter Band */}
      <section className={styles.newsletterBand} aria-label="Subscribe to newsletter">
        <div className={styles.newsletterCopy}>
          <h2>Subscribe to<br />Our Newsletter<span aria-hidden="true">.</span></h2>
          <p>
            Stay up-to-date on the latest tech guides, placement insights, and batch updates from Netcoder Technology.
          </p>
        </div>
        <form
          className={styles.newsletterForm}
          onSubmit={(e) => {
            e.preventDefault();
            if (!newsletterEmail.trim()) return;
            setNewsletterDone(true);
            setNewsletterEmail("");
          }}
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            aria-label="Your email address"
            value={newsletterEmail}
            onChange={(e) => {
              setNewsletterEmail(e.target.value);
              if (newsletterDone) setNewsletterDone(false);
            }}
          />
          <button type="submit">
            {newsletterDone ? "Subscribed ✓" : "Subscribe →"}
          </button>
        </form>
      </section>
    </div>
  );
}
