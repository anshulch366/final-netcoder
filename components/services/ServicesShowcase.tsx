"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import styles from "./ServicesShowcase.module.css";

const HERO_CAPABILITIES = [
  "Digital Marketing",
  "Web Development",
  "App Development",
  "Product Photoshoot",
  "Content Creation",
  "SEO & Branding",
];

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  desc: string;
  overview: string;
  timeline: string;
  technologies: string[];
  deliverables: string[];
  featured: boolean;
}

const SERVICE_FOLDERS: ServiceItem[] = [
  {
    id: "digital-marketing",
    num: "01",
    title: "Digital Marketing & Ads",
    desc: "Performance Google & Meta ad campaigns, audience funnels, and local Dharamshala/India SEO built to drive qualified leads.",
    overview:
      "Full-funnel paid and organic acquisition engineered around cost-per-lead, direct bookings, and measurable revenue growth.",
    timeline: "Monthly Retainer / 2-Week Launch",
    technologies: ["Google Ads", "Meta Ads Manager", "GA4", "Google Tag Manager", "Search Console", "Ahrefs"],
    deliverables: [
      "Local & Technical SEO audits",
      "Search, Display & YouTube ad setup",
      "Meta retargeting & lead funnels",
      "Monthly ROI & conversion dashboards",
    ],
    featured: false,
  },
  {
    id: "web-app-development",
    num: "02",
    title: "Web & App Development",
    desc: "High-speed Next.js websites, custom booking platforms, Android/iOS apps, Laravel APIs, and SaaS dashboards engineered to scale.",
    overview:
      "Production-grade websites, mobile apps, LMS portals, CRM systems, and custom ERPs built with clean architecture and strong security.",
    timeline: "3–8 Weeks",
    technologies: ["Next.js", "React", "TypeScript", "Laravel", "MySQL", "Flutter / React Native", "Vercel / AWS"],
    deliverables: [
      "Responsive SEO-ready websites",
      "Android & iOS mobile applications",
      "Secure REST APIs & admin panels",
      "Cloud deployment, SSL & analytics",
    ],
    featured: true,
  },
  {
    id: "product-photoshoot",
    num: "03",
    title: "Product Photoshoot",
    desc: "Studio & on-location commercial photography for resorts, hospitality, retail products, and events with clean editorial retouching.",
    overview:
      "High-resolution visual shoots tailored for websites, e-commerce catalogs, Instagram feeds, and billboard print campaigns.",
    timeline: "1–3 Days Shoot + 4 Days Edit",
    technologies: ["DSLR / Mirrorless Full-Frame", "Studio Lighting", "Adobe Lightroom", "Adobe Photoshop", "Drone Aerial"],
    deliverables: [
      "Product & packaging catalog shots",
      "Resort & hospitality interior shoots",
      "Event & tent decor coverage",
      "Web-optimized & print-ready exports",
    ],
    featured: false,
  },
  {
    id: "content-reels",
    num: "04",
    title: "Content & Reels",
    desc: "Scroll-stopping short-form reels, brand storytelling, copywriting, and social media content calendars built for high engagement.",
    overview:
      "Consistent video production, motion graphics, and persuasive copywriting designed to build brand authority across Instagram and YouTube.",
    timeline: "Weekly / Monthly Packs",
    technologies: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Canva Pro", "CapCut Pro", "Motion Graphics"],
    deliverables: [
      "Short-form reels & promo edits",
      "Scriptwriting & hook strategy",
      "Social carousels & ad creatives",
      "Posting schedule & growth tracking",
    ],
    featured: false,
  },
  {
    id: "branding-typography",
    num: "05",
    title: "Branding & Typography",
    desc: "Logos, expressive typography systems, packaging concepts, and print-to-digital brand guidelines that make businesses memorable.",
    overview:
      "Cohesive visual identity systems uniting custom typography, color architecture, logos, and editorial design standards.",
    timeline: "2–4 Weeks",
    technologies: ["Adobe Illustrator", "Figma", "Adobe InDesign", "Photoshop", "Typography Grids", "Design Tokens"],
    deliverables: [
      "Logo suite & visual identity mark",
      "Color palette & typography system",
      "Packaging, menus & print collateral",
      "Comprehensive brand guideline PDF",
    ],
    featured: false,
  },
  {
    id: "growth-consultation",
    num: "06",
    title: "Growth Consultation",
    desc: "Dedicated strategy audit covering your website UX, local search ranking gaps, ad funnel leaks, and conversion roadmap.",
    overview:
      "Hands-on 1:1 consulting to align your website, mobile presence, content, and ad spend around the highest-ROI opportunities.",
    timeline: "1-Week Audit & Roadmap",
    technologies: ["Lighthouse", "PageSpeed Insights", "GA4", "Hotjar / Heatmaps", "SEO Audits", "CRM Funnels"],
    deliverables: [
      "Technical UX & speed scorecard",
      "Competitor & keyword gap analysis",
      "90-day prioritized growth roadmap",
      "Team review & Q&A session",
    ],
    featured: false,
  },
];

interface CaseStudy {
  slug: string;
  tag: string;
  title: string;
  client: string;
  year: string;
  desc: string;
  image: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stats: Array<{ value: string; label: string }>;
}

const CASES: CaseStudy[] = [
  {
    slug: "dhauladhar-high-resort",
    tag: "Hospitality · Web + Photoshoot + SEO",
    title: "Dhauladhar High Resort",
    client: "Dhauladhar High Resort, Dharamshala",
    year: "2026",
    desc: "Mountain retreat showcase website with direct booking flow, editorial photography direction, local Himachal SEO, and seasonal ad funnels.",
    image: "/site-assets/images/cases/resort-poster.webp",
    challenge:
      "Heavy reliance on third-party booking portals reduced margins and kept direct brand search visibility low during peak seasons.",
    solution:
      "Designed a crisp high-speed showcase site highlighting rooms & views, launched targeted Meta/Google seasonal campaigns, and optimized local search rankings.",
    deliverables: ["Web Development", "Direct Booking UI", "Local SEO", "Meta & Google Ads", "Photo Direction"],
    stats: [
      { value: "+180%", label: "Direct Inquiries" },
      { value: "Top 3", label: "Local Search" },
      { value: "1.1s", label: "Mobile Load" },
    ],
  },
  {
    slug: "kd-tent-house",
    tag: "Events · Branding + Web + Local SEO",
    title: "KD Tent House",
    client: "KD Tent House, Kangra Valley",
    year: "2025",
    desc: "Luxury wedding & event rental portfolio with fast gallery pages, local search visibility, and instant WhatsApp booking leads.",
    image: "/site-assets/images/cases/tent-house-poster.webp",
    challenge:
      "High-value wedding & corporate event clients struggled to browse decor setups online before calling for quotes.",
    solution:
      "Built a clean event gallery experience with category filtering, instant WhatsApp quote CTAs, and Kangra/Dharamshala local SEO optimization.",
    deliverables: ["Brand Identity", "Portfolio Website", "Event Photoshoot", "Local SEO", "WhatsApp Leads"],
    stats: [
      { value: "3.2×", label: "Quote Requests" },
      { value: "100%", label: "Mobile Ready" },
      { value: "24/7", label: "Lead Capture" },
    ],
  },
  {
    slug: "typography-brand-systems",
    tag: "Identity · Print + Digital",
    title: "Typography & Brand Systems",
    client: "Netcoder Design Studio",
    year: "2026",
    desc: "Bold editorial typography, poster design, packaging concepts, and cohesive visual identity systems built to stand out.",
    image: "/site-assets/images/courses/graphic-web-designing.webp",
    challenge:
      "Growing brands needed consistent typography and visual systems that work equally cleanly on billboards, packaging, and web apps.",
    solution:
      "Crafted custom typographic grids, scalable color tokens, print-ready poster systems, and reusable Figma brand libraries.",
    deliverables: ["Typography Systems", "Logo & Mark", "Poster Design", "Packaging", "Brand Guidelines"],
    stats: [
      { value: "50+", label: "Brands Styled" },
      { value: "20+", label: "Design Systems" },
      { value: "95%", label: "Client Retention" },
    ],
  },
  {
    slug: "netcoder-product-suite",
    tag: "Our Products · Web & App ERP",
    title: "Netcoder Product Suite",
    client: "In-House SaaS Products",
    year: "2026",
    desc: "Full-stack platforms engineered by our team: Student LMS, Lead CRM, real-time NetChat, and Biometric Office ERP.",
    image: "/site-assets/images/courses/full-stack.webp",
    challenge:
      "Managing student batches, leads, staff attendance, and team chat across disconnected tools slowed daily operations.",
    solution:
      "Built a unified Next.js + Laravel Sanctum + MySQL ecosystem with RBAC security, biometric hardware sync, and live analytics.",
    deliverables: ["Next.js Frontend", "Laravel REST API", "Mobile Web App", "NetChat Workspace", "Biometric Sync"],
    stats: [
      { value: "4", label: "Core Products" },
      { value: "10+", label: "Yrs Experience" },
      { value: "99.9%", label: "API Uptime" },
    ],
  },
];

const TEAM = [
  { name: "Nitin Kapoor", role: "Founder & Tech Lead", img: "/images/academy/founder-nitin.jpg" },
  { name: "Pallavi Chandra", role: "Data & Strategy Lead", img: "/images/academy/mentor-pallavi.jpg" },
  { name: "Sandeep Bhati", role: "Performance Marketing", img: "/images/academy/mentor-sandeep.jpg" },
  { name: "Ayushi Jain", role: "Security & Engineering", img: "/images/academy/mentor-ayushi.jpg" },
];

function RotatingStamp({ light = false }: { light?: boolean }) {
  const uid = light ? "stamp-light" : "stamp-dark";
  return (
    <a
      href="#contact"
      className={light ? `${styles.stampBtn} ${styles.stampBtnLight}` : styles.stampBtn}
      aria-label="Book a call"
    >
      <svg viewBox="0 0 120 120" className={styles.stampRing} aria-hidden="true">
        <defs>
          <path
            id={uid}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text fill="currentColor" fontSize="10.2" fontWeight="700" letterSpacing="2.4">
          <textPath href={`#${uid}`}>BOOK A CALL • BOOK A CALL • </textPath>
        </text>
      </svg>
      <span className={styles.stampCenter} aria-hidden="true">
        <Play size={16} fill="currentColor" />
      </span>
    </a>
  );
}

const TORN_PATH =
  "M0,22 L28,12 L52,26 L88,8 L120,24 L158,10 L192,28 L230,12 L272,26 L310,6 L354,22 L396,10 L440,28 L480,14 L526,24 L570,8 L616,26 L660,12 L704,28 L752,8 L798,24 L844,10 L888,26 L936,12 L982,28 L1026,10 L1072,24 L1116,8 L1160,26 L1204,12 L1248,24 L1280,16 L1280,0 L0,0 Z";

export default function ServicesShowcase() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!activeCase && !activeService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCase(null);
        setActiveService(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCase, activeService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className={styles.page}>
      {/* Minimal Editorial Navbar */}
      <header className={styles.navbar}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <Link href="/services" className={styles.brand} aria-label="Netcoder Digital Studio">
            <img src="/site-assets/images/logo.png" alt="Netcoder Technology" className={styles.brandLogo} />
            <span className={styles.brandBadge}>Studio</span>
          </Link>

          <a href="#contact" className={styles.consultLink}>
            Get consultation <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <div className={styles.navRight}>
            <nav className={styles.socialNav} aria-label="Social links">
              <a
                href="https://www.instagram.com/netcodertechnology?knvt=ZHBiYWxrdXN2ampw"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/share/1A4aHPyWvY/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                href="https://youtube.com/@netcodertechnology?si=97WqnXpOxecOeqL7"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            </nav>

            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={styles.drawer}>
            <nav className={`${styles.container} ${styles.drawerLinks}`} aria-label="Services menu">
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="#cases" onClick={() => setMenuOpen(false)}>Case Studies</a>
              <a href="#team" onClick={() => setMenuOpen(false)}>Team</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <Link href="/" onClick={() => setMenuOpen(false)}>Academy ↗</Link>
            </nav>
          </div>
        )}
      </header>

      {/* 1. CLEAN RESPONSIVE SPLIT HERO (One Side Text, One Side Visual) */}
      <section className={styles.splitHero}>
        <div className={`${styles.container} ${styles.splitHeroGrid}`}>
          <div className={styles.splitHeroCopy}>
            <span className={styles.splitEyebrow}>
              <span className={styles.splitEyebrowDot} aria-hidden="true" />
              <span>Netcoder Digital Studio · Dharamshala &amp; India</span>
            </span>

            <h1 className={styles.splitTitle}>
              We Build Brands, Websites, Apps &amp;{" "}
              <span className={styles.splitTitleAccent}>Growth Engines.</span>
            </h1>

            <p className={styles.splitDesc}>
              Your full-service creative and engineering partner for custom web &amp; mobile app
              development, digital marketing, product photoshoots, scroll-stopping reels, branding,
              and local SEO.
            </p>

            <div className={styles.splitActions}>
              <a href="#contact" className={styles.splitPrimaryBtn}>
                Start a Project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#cases" className={styles.splitSecondaryBtn}>
                View Case Studies
              </a>
            </div>

            <div className={styles.splitCaps} aria-label="Agency capabilities">
              {HERO_CAPABILITIES.map((cap) => (
                <a key={cap} href="#services" className={styles.heroCapChip}>
                  {cap}
                </a>
              ))}
            </div>

            <div className={styles.splitStats} aria-label="Client trust metrics">
              <div>
                <strong>50+</strong>
                <span>Happy Clients</span>
              </div>
              <div>
                <strong>120+</strong>
                <span>Projects Shipped</span>
              </div>
              <div>
                <strong>10+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </div>

          <div className={styles.splitHeroVisual}>
            <div className={styles.splitImgFrame}>
              <img
                src="/site-assets/images/services-hero-studio.webp"
                alt="Netcoder Digital Studio web, app, product photoshoot, and digital marketing showcase"
                className={styles.splitImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 01 ABOUT */}
      <section className={styles.aboutSection} id="about">
        <div className={styles.container}>
          <span className={styles.sectionIndex}>01 About</span>

          <div className={styles.weAreRow}>
            <div className={styles.weAreWordWrap}>
              <p className={styles.microNote}>No noise. Just results.</p>
              <h2 className={styles.weAreWord}>WE</h2>
            </div>

            <div className={styles.aboutPhotoBox}>
              <img
                src="/site-assets/images/free-resources-studio.webp"
                alt="Netcoder Digital Studio team in Dharamshala"
                loading="lazy"
              />
            </div>

            <div className={styles.weAreWordWrap}>
              <p className={styles.microNote}>Bold ideas. Killer execution.</p>
              <h2 className={styles.weAreWord}>ARE</h2>
            </div>
          </div>

          <div className={styles.manifesto}>
            <h3 className={styles.manifestoHeading}>
              We don&apos;t just build websites — we build complete digital brands.
            </h3>
            <p className={styles.manifestoText}>
              From custom Next.js websites and mobile apps to product photoshoots, viral reels,
              typography systems, and performance marketing across Dharamshala &amp; India.
            </p>
            <p className={styles.manifestoText}>
              We&apos;ve helped hospitality resorts, event brands, retail products, and startups
              turn attention into real bookings, qualified leads, and lasting authority.
            </p>
          </div>
        </div>
      </section>

      {/* 3. 02 SERVICES — Staggered Folder Tab Cards */}
      <section className={styles.servicesSection} id="services">
        <div className={styles.container}>
          <div className={styles.servicesHead}>
            <span className={styles.sectionIndex}>02 Services</span>
            <h2 className={styles.servicesBigTitle}>
              We don&apos;t follow the trends. We create them.
            </h2>
          </div>

          <div className={styles.servicesLayout}>
            <div>
              <RotatingStamp light />
            </div>

            <div className={styles.folderGrid}>
              {SERVICE_FOLDERS.map((svc) => (
                <button
                  key={svc.num}
                  type="button"
                  data-num={svc.num}
                  onClick={() => setActiveService(svc)}
                  className={
                    svc.featured
                      ? `${styles.folderCard} ${styles.folderCardFeatured}`
                      : styles.folderCard
                  }
                  style={{ width: "100%", textAlign: "left", cursor: "pointer" }}
                >
                  <div>
                    <h3 className={styles.folderTitle}>{svc.title}</h3>
                    <p className={styles.folderDesc}>{svc.desc}</p>
                  </div>
                  <span className={styles.folderFoot}>
                    Explore tech &amp; details <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 03 OUR CASES — Interactive Case Study Cards */}
      <section className={styles.casesSection} id="cases">
        <div className={styles.container}>
          <div className={styles.casesLayout}>
            <div>
              <span className={styles.sectionIndex}>03 Case Studies</span>
              <h2 className={styles.casesHeading}>Our Cases</h2>
              <p className={styles.manifestoText} style={{ marginTop: "0.75rem", textAlign: "left" }}>
                Click any project card to open the full case study breakdown, deliverables, and
                results.
              </p>
            </div>

            <div className={styles.casesGrid}>
              {CASES.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveCase(item)}
                  className={`${styles.caseTile} ${styles.caseTileBtn}`}
                >
                  <div>
                    <span className={styles.caseTag}>{item.tag}</span>
                    <h3 className={styles.caseTitle}>{item.title}</h3>
                    <p className={styles.caseDesc}>{item.desc}</p>
                  </div>
                  <div className={styles.casePoster}>
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <span className={styles.caseArrow}>
                    Open case study <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 Process Section */}
      <section className={styles.processSection} id="process">
        <div className={styles.container}>
          <span className={styles.sectionIndex}>How We Work</span>
          <h2 className={styles.casesHeading}>From Idea to Launch</h2>
          <div className={styles.processGrid}>
            {[
              { step: "01 Discover", title: "Audit & Strategy", desc: "Deep dive into your brand, local market, competitors, and conversion goals." },
              { step: "02 Create", title: "Design & Content", desc: "Editorial UI/UX, typography systems, product photoshoots, and scroll-stopping reels." },
              { step: "03 Build", title: "Web, App & SEO", desc: "High-speed Next.js/Laravel builds, mobile apps, and clean technical SEO setup." },
              { step: "04 Scale", title: "Ads & Growth", desc: "Performance Meta & Google campaigns with monthly ROI reporting and iteration." },
            ].map((item) => (
              <article key={item.step} className={styles.processCard}>
                <span className={styles.processStep}>{item.step}</span>
                <h3 className={styles.processTitle}>{item.title}</h3>
                <p className={styles.processDesc}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 04 TEAM — Full-Bleed Crimson/Orange Band with Torn Paper Edges */}
      <section className={styles.teamSection} id="team">
        <svg className={styles.tornEdgeTop} viewBox="0 0 1280 36" preserveAspectRatio="none" aria-hidden="true">
          <path d={TORN_PATH} fill="#faf7f5" />
        </svg>

        <div className={styles.container}>
          <span className={styles.teamIndex}>04 Team</span>
          <h2 className={styles.teamHeading}>We don&apos;t follow the trends. We create them.</h2>

          <div className={styles.teamGrid}>
            {TEAM.map((member) => (
              <article key={member.name} className={styles.memberCard}>
                <img src={member.img} alt={member.name} loading="lazy" />
                <div className={styles.memberOverlay}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.5rem" }} aria-hidden="true">
            <span
              style={{
                display: "inline-grid",
                width: 38,
                height: 38,
                placeItems: "center",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.45)",
              }}
            >
              <ArrowLeft size={16} />
            </span>
            <span
              style={{
                display: "inline-grid",
                width: 38,
                height: 38,
                placeItems: "center",
                borderRadius: 999,
                background: "#ffffff",
                color: "#b83214",
              }}
            >
              <ArrowRight size={16} />
            </span>
          </div>
        </div>

        <svg className={styles.tornEdgeBottom} viewBox="0 0 1280 36" preserveAspectRatio="none" aria-hidden="true">
          <path d={TORN_PATH} fill="#faf7f5" />
        </svg>
      </section>

      {/* 6. 05 CONTACTS */}
      <section className={styles.contactSection} id="contact">
        <div className={styles.container}>
          <span className={styles.sectionIndex}>05 Contacts</span>

          <div className={styles.contactGrid}>
            <div>
              <h2 className={styles.contactHeading}>
                Drop us a message and we&apos;ll turn your traffic into conversions
              </h2>

              <form onSubmit={handleSubmit} className={styles.form}>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="[ YOUR NAME ]"
                  className={styles.field}
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="[ PHONE ]"
                  className={styles.field}
                />
                <input
                  type="text"
                  name="message"
                  required
                  placeholder="[ MESSAGE ]"
                  className={styles.field}
                />
                <button type="submit" className={styles.submitBtn}>
                  Send message <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                {sent && (
                  <p className={styles.formSuccess}>
                    Thanks! Our Netcoder studio team will reach out shortly.
                  </p>
                )}
              </form>
            </div>

            <div className={styles.bulbWrap} aria-hidden="true">
              <svg viewBox="0 0 160 200" className={styles.bulbSvg} fill="none">
                <path
                  d="M80 18 C46 18 22 44 22 76 C22 100 36 116 48 128 C54 134 56 142 56 150 H104 C104 142 106 134 112 128 C124 116 138 100 138 76 C138 44 114 18 80 18 Z"
                  fill="#ff5532"
                  stroke="#141414"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M66 150 V120 C66 110 74 102 80 102 C86 102 94 110 94 120 V150"
                  stroke="#faf7f5"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <rect x="56" y="152" width="48" height="12" rx="4" fill="#d9d1ca" stroke="#141414" strokeWidth="4" />
                <rect x="60" y="166" width="40" height="11" rx="4" fill="#d9d1ca" stroke="#141414" strokeWidth="4" />
                <path d="M68 178 C68 186 92 186 92 178" fill="#141414" />
              </svg>
            </div>
          </div>

          <nav className={styles.bottomNav} aria-label="Studio navigation">
            <Link href="/" className={styles.bottomNavLink}>
              Home<small>(page)</small>
            </Link>
            <a href="#about" className={styles.bottomNavLink}>
              About<small>(us)</small>
            </a>
            <a href="#cases" className={styles.bottomNavLink}>
              Cases<small>(portfolio)</small>
            </a>
            <a href="#services" className={styles.bottomNavLink}>
              Services<small>(studio)</small>
            </a>
            <a href="#contact" className={styles.bottomNavLink}>
              Contact<small>(us)</small>
            </a>
          </nav>
        </div>
      </section>

      {/* Service Detail Modal (Technologies & Deliverables) */}
      {activeService && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Service details: ${activeService.title}`}
          onClick={() => setActiveService(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div className={styles.modalTopBar}>
              <span className={styles.caseTag}>
                Service {activeService.num} · {activeService.timeline}
              </span>
              <button
                type="button"
                className={styles.modalCloseBtn}
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "1.65rem" }}>
              <h3 className={styles.modalTitle}>{activeService.title}</h3>
              <p className={styles.modalText}>{activeService.overview}</p>

              <h4 className={styles.modalSubHead}>Technologies &amp; Tools We Use</h4>
              <div className={styles.modalChips}>
                {activeService.technologies.map((tech) => (
                  <span key={tech} className={styles.modalChip}>
                    {tech}
                  </span>
                ))}
              </div>

              <h4 className={styles.modalSubHead} style={{ marginTop: "1.25rem" }}>
                What&apos;s Included
              </h4>
              <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.15rem", display: "grid", gap: "0.45rem" }}>
                {activeService.deliverables.map((item) => (
                  <li key={item} className={styles.modalText}>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?service=${activeService.id}`}
                className={styles.modalCta}
                onClick={() => setActiveService(null)}
              >
                Request a quote <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Case Study Detail Modal */}
      {activeCase && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${activeCase.title}`}
          onClick={() => setActiveCase(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTopBar}>
              <span className={styles.caseTag}>
                {activeCase.client} · {activeCase.year}
              </span>
              <button
                type="button"
                className={styles.modalCloseBtn}
                aria-label="Close case study"
                onClick={() => setActiveCase(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalPoster}>
                <img src={activeCase.image} alt={activeCase.title} />
              </div>

              <div>
                <span className={styles.caseTag}>{activeCase.tag}</span>
                <h3 className={styles.modalTitle}>{activeCase.title}</h3>
                <p className={styles.modalText}>{activeCase.desc}</p>

                <div className={styles.modalStats}>
                  {activeCase.stats.map((s) => (
                    <div key={s.label} className={styles.modalStatBox}>
                      <span className={styles.modalStatVal}>{s.value}</span>
                      <span className={styles.modalStatLbl}>{s.label}</span>
                    </div>
                  ))}
                </div>

                <h4 className={styles.modalSubHead}>Challenge</h4>
                <p className={styles.modalText}>{activeCase.challenge}</p>

                <h4 className={styles.modalSubHead}>Solution</h4>
                <p className={styles.modalText}>{activeCase.solution}</p>

                <h4 className={styles.modalSubHead}>Deliverables</h4>
                <div className={styles.modalChips}>
                  {activeCase.deliverables.map((d) => (
                    <span key={d} className={styles.modalChip}>
                      {d}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/contact?project=${activeCase.slug}`}
                  className={styles.modalCta}
                  onClick={() => setActiveCase(null)}
                >
                  Start a similar project <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
