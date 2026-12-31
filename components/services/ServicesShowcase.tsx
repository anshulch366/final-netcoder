"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Check,
  Code2,
  Megaphone,
  Menu,
  Palette,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import styles from "./ServicesShowcase.module.css";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  timeline: string;
  overview: string;
  technologies: string[];
  deliverables: string[];
  Icon: typeof Code2;
}

const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Application Development",
    desc: "Fast, SEO-ready Next.js, React, and Laravel websites, portals, and booking platforms built to convert.",
    timeline: "2–5 Weeks",
    overview: "Clean, high-speed responsive websites and web applications built under accounts you fully own.",
    technologies: ["Next.js", "React", "TypeScript", "Laravel", "MySQL", "Vercel"],
    deliverables: ["Custom responsive UI", "Core Web Vitals tuning", "SEO metadata & sitemap", "WhatsApp & lead forms"],
    Icon: Code2,
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    desc: "Cross-platform Android and iOS apps engineered with smooth UX, authentication, and real-time APIs.",
    timeline: "4–10 Weeks",
    overview: "User-friendly mobile apps backed by secure cloud REST APIs and live admin dashboards.",
    technologies: ["Flutter / React Native", "Laravel API", "MySQL", "Firebase"],
    deliverables: ["Android & iOS builds", "Push notifications", "Admin dashboard", "Store launch support"],
    Icon: Smartphone,
  },
  {
    id: "digital-marketing",
    title: "SEO & Digital Marketing",
    desc: "Local Dharamshala/India SEO, AI search visibility, Google & Meta ads focused on real inquiries.",
    timeline: "Monthly Retainer",
    overview: "Data-driven acquisition campaigns measured directly by phone calls, bookings, and cost-per-lead.",
    technologies: ["Google Ads", "Meta Ads", "GA4", "Search Console", "Ahrefs"],
    deliverables: ["Technical & local SEO", "Paid search & Meta funnels", "AI citation readiness", "Monthly ROI reports"],
    Icon: Megaphone,
  },
  {
    id: "product-photoshoot",
    title: "Product & Resort Photoshoot",
    desc: "Commercial studio and on-location photography for hospitality, events, retail products, and campaigns.",
    timeline: "1–3 Days Shoot",
    overview: "Crisp high-resolution photography and color grading tailored for web, social feeds, and print.",
    technologies: ["Full-Frame Mirrorless", "Studio Lighting", "Lightroom", "Photoshop", "Drone"],
    deliverables: ["Product & interior shoots", "Event & decor coverage", "Editorial retouching", "WebP & print exports"],
    Icon: Camera,
  },
  {
    id: "branding-typography",
    title: "Branding & Typography",
    desc: "Logos, expressive typography systems, packaging concepts, and cohesive visual identity guidelines.",
    timeline: "2–4 Weeks",
    overview: "Timeless brand design systems uniting custom typography, color architecture, and print collateral.",
    technologies: ["Illustrator", "Figma", "InDesign", "Photoshop"],
    deliverables: ["Logo suite & marks", "Typography & color tokens", "Packaging & posters", "Brand guideline PDF"],
    Icon: Palette,
  },
  {
    id: "custom-software",
    title: "Custom Software & ERP",
    desc: "Student LMS, Lead CRM, real-time NetChat, and biometric attendance systems built for daily operations.",
    timeline: "4–12 Weeks",
    overview: "Replace disconnected spreadsheets with secure role-based portals engineered around your workflow.",
    technologies: ["Laravel", "Next.js", "MySQL", "Sanctum RBAC", "REST APIs"],
    deliverables: ["Custom DB & APIs", "Role-based security", "Live analytics & exports", "Ongoing maintenance"],
    Icon: ShieldCheck,
  },
];

const TECH_TABS = ["All", "Frontend", "Backend", "Database", "Tools"] as const;
type TechTab = (typeof TECH_TABS)[number];

const TECH_LOGOS: Array<{ name: string; logo: string; cat: TechTab }> = [
  { name: "Next.js", logo: "/images/subjects/nextjs.webp", cat: "Frontend" },
  { name: "React", logo: "/images/subjects/react.webp", cat: "Frontend" },
  { name: "JavaScript", logo: "/images/subjects/javascript.webp", cat: "Frontend" },
  { name: "TypeScript", logo: "/images/subjects/typescript.webp", cat: "Frontend" },
  { name: "HTML5", logo: "/images/subjects/html.webp", cat: "Frontend" },
  { name: "CSS3", logo: "/images/subjects/css.webp", cat: "Frontend" },
  { name: "Node.js", logo: "/images/subjects/nodejs.webp", cat: "Backend" },
  { name: "PHP", logo: "/images/subjects/php.webp", cat: "Backend" },
  { name: "Python", logo: "/images/subjects/python.webp", cat: "Backend" },
  { name: "Django", logo: "/images/subjects/django.webp", cat: "Backend" },
  { name: "MySQL", logo: "/images/subjects/mysql.webp", cat: "Database" },
  { name: "MongoDB", logo: "/images/subjects/mongodb.webp", cat: "Database" },
  { name: "PostgreSQL", logo: "/images/subjects/postgresql.webp", cat: "Database" },
  { name: "Git", logo: "/images/subjects/git.webp", cat: "Tools" },
  { name: "AWS", logo: "/images/subjects/aws.webp", cat: "Tools" },
  { name: "SQL", logo: "/images/subjects/sql.webp", cat: "Database" },
];

interface CaseStudy {
  slug: string;
  tag: string;
  title: string;
  client: string;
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
    desc: "Mountain retreat website with direct booking flow, local Himachal SEO, and seasonal ad funnels.",
    image: "/site-assets/images/cases/resort-poster.webp",
    challenge: "Heavy reliance on third-party booking portals lowered direct margins and brand search reach.",
    solution: "Built a fast direct-booking showcase site, ran seasonal Meta/Google ads, and boosted local SEO.",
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
    desc: "Luxury wedding & event rental portfolio with gallery pages, local SEO, and WhatsApp leads.",
    image: "/site-assets/images/cases/tent-house-poster.webp",
    challenge: "High-value wedding clients struggled to browse decor setups online before requesting quotes.",
    solution: "Delivered a responsive gallery with instant WhatsApp inquiry CTAs and local search optimization.",
    deliverables: ["Brand Identity", "Portfolio Website", "Event Photoshoot", "Local SEO", "WhatsApp Leads"],
    stats: [
      { value: "3.2×", label: "Quote Requests" },
      { value: "100%", label: "Mobile Ready" },
      { value: "24/7", label: "Lead Capture" },
    ],
  },
  {
    slug: "typography-brand-systems",
    tag: "Identity · Typography & Print",
    title: "Typography & Brand Systems",
    client: "Netcoder Design Studio",
    desc: "Editorial typography, posters, packaging concepts, and cohesive visual identity guidelines.",
    image: "/site-assets/images/courses/graphic-web-designing.webp",
    challenge: "Growing brands needed unified design rules across print, social media, and digital apps.",
    solution: "Crafted scalable typography grids, color systems, and reusable Figma brand libraries.",
    deliverables: ["Typography Systems", "Logo & Mark", "Poster Design", "Packaging", "Brand Guidelines"],
    stats: [
      { value: "50+", label: "Brands Styled" },
      { value: "20+", label: "Design Systems" },
      { value: "95%", label: "Retention" },
    ],
  },
  {
    slug: "netcoder-product-suite",
    tag: "Our Products · SaaS ERP",
    title: "Netcoder Product Suite",
    client: "In-House Software Products",
    desc: "Unified Student LMS, Lead CRM, real-time NetChat, and Biometric Office ERP built in-house.",
    image: "/site-assets/images/courses/full-stack.webp",
    challenge: "Disconnected spreadsheets slowed daily student, sales, and staff operations.",
    solution: "Built a unified Next.js + Laravel Sanctum + MySQL suite with RBAC and biometric sync.",
    deliverables: ["Next.js Frontend", "Laravel REST API", "NetChat Workspace", "Biometric Sync", "RBAC"],
    stats: [
      { value: "4", label: "Core Products" },
      { value: "10+", label: "Years Built" },
      { value: "99.9%", label: "Uptime" },
    ],
  },
];

const REVIEWS = [
  {
    quote: "Netcoder built our website and improved our local Google presence within weeks. Direct inquiries jumped immediately.",
    author: "Hospitality Partner",
    role: "Dhauladhar High Resort",
  },
  {
    quote: "Our event galleries load super fast on mobile and WhatsApp quote requests doubled during wedding season.",
    author: "Event Management Team",
    role: "KD Tent House",
  },
  {
    quote: "Clean code, clear communication, and zero hidden surprises. Everything was delivered on time under accounts we own.",
    author: "Startup Founder",
    role: "Himachal Tech Client",
  },
];

export default function ServicesShowcase() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [techTab, setTechTab] = useState<TechTab>("All");
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [formDone, setFormDone] = useState(false);

  const visibleTech =
    techTab === "All" ? TECH_LOGOS : TECH_LOGOS.filter((item) => item.cat === techTab);

  useEffect(() => {
    if (!activeService && !activeCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveService(null);
        setActiveCase(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeService, activeCase]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormDone(true);
    e.currentTarget.reset();
  };

  return (
    <div className={styles.page}>
      {/* 1. Sticky White Header */}
      <header className={styles.navbar}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <Link href="/services" className={styles.brand} aria-label="Netcoder Digital Studio">
            <img src="/site-assets/images/logo.webp" alt="Netcoder Technology" className={styles.brandLogo} />
          </Link>

          <nav className={styles.navLinks} aria-label="Services navigation">
            <a href="#why">Why Us</a>
            <a href="#services">Services</a>
            <a href="#tech">Tech Stack</a>
            <a href="#cases">Work</a>
            <a href="#reviews">Reviews</a>
            <Link href="/">Academy</Link>
          </nav>

          <div className={styles.navActions}>
            <a href="tel:+919816732055" className={styles.navPhone}>
              <Phone size={14} aria-hidden="true" />
              <span>+91 98167 32055</span>
            </a>
            <a href="#contact" className={styles.navCta}>
              Let&apos;s Talk
            </a>
            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={styles.drawer}>
            <div className={`${styles.container} ${styles.drawerInner}`}>
              <a href="#why" onClick={() => setMenuOpen(false)}>Why Us</a>
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="#tech" onClick={() => setMenuOpen(false)}>Tech Stack</a>
              <a href="#cases" onClick={() => setMenuOpen(false)}>Work</a>
              <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
              <Link href="/" onClick={() => setMenuOpen(false)}>Academy ↗</Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. White Split Hero */}
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Netcoder Digital Studio · Dharamshala</span>
            <h1 className={styles.heroTitle}>
              Top Web, App, Marketing &amp; Creative Studio{" "}
              <span className={styles.accent}>Trusted by Brands</span>
            </h1>
            <p className={styles.heroDesc}>
              From fast Next.js websites and mobile apps to SEO, Meta/Google ads, product
              photoshoots, and custom ERP software — Netcoder helps Himachal &amp; global businesses
              grow with clarity.
            </p>
            <div className={styles.heroBtns}>
              <a href="#contact" className={styles.primaryBtn}>
                Start a Project <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#cases" className={styles.secondaryBtn}>
                View Case Studies
              </a>
            </div>
          </div>

          <div className={styles.heroMedia}>
            <img
              src="/site-assets/images/free-resources-studio.webp"
              alt="Netcoder Digital Studio team collaborating on client projects"
            />
          </div>
        </div>

        <div className={styles.clientsBar}>
          <div className={styles.container}>
            <p className={styles.clientsLabel}>Clients, Resorts &amp; Products We Build</p>
            <div className={styles.clientsRow}>
              <span>KD Tent House</span>
              <span>Dhauladhar High Resort</span>
              <span>Typography Studio</span>
              <span>Netcoder LMS</span>
              <span>NetChat</span>
              <span>Biometric ERP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Work With Netcoder */}
      <section className={styles.whySection} id="why">
        <div className={`${styles.container} ${styles.whyGrid}`}>
          <div>
            <span className={styles.eyebrow}>Why Netcoder</span>
            <h2 className={styles.sectionHeading}>Why Work With Netcoder Technology?</h2>
            <p className={styles.sectionSub}>
              Backed by 10+ years of software engineering, design, and training excellence in
              Dharamshala — one accountable team handling build, content, and growth.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <a href="#contact" className={styles.primaryBtn}>
                Book Free Consultation <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.whyCards}>
            {[
              { title: "Fast Execution", desc: "Weekly demos and clean milestones so you always see progress live." },
              { title: "Product-Grade Code", desc: "Secure Next.js, Laravel, and MySQL architecture built to scale." },
              { title: "SEO & Growth Built-In", desc: "Schema, Core Web Vitals, and local ranking baked in from day one." },
              { title: "Full Creative Under One Roof", desc: "Product photoshoots, reels, branding, and typography without juggling vendors." },
              { title: "Transparent Pricing", desc: "Written scope, exact timeline, and fixed quotes within 48 hours." },
              { title: "100% Ownership", desc: "Every domain, codebase, and ad account stays directly in your name." },
            ].map((item) => (
              <article key={item.title} className={styles.whyCard}>
                <span className={styles.whyIcon} aria-hidden="true">
                  <Zap size={17} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Stats & Quote */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Track Record</span>
          <h2 className={styles.sectionHeading}>Your Project is in Trusted Hands</h2>

          <div className={styles.statsGrid}>
            <div className={styles.statTile}>
              <p className={styles.statVal}>10<span>+</span></p>
              <p className={styles.statLbl}>Years in IT &amp; Digital</p>
            </div>
            <div className={styles.statTile}>
              <p className={styles.statVal}>120<span>+</span></p>
              <p className={styles.statLbl}>Projects Delivered</p>
            </div>
            <div className={styles.statTile}>
              <p className={styles.statVal}>50<span>+</span></p>
              <p className={styles.statLbl}>Happy Brands &amp; Clients</p>
            </div>
            <div className={styles.statTile}>
              <p className={styles.statVal}>95<span>%</span></p>
              <p className={styles.statLbl}>Client Retention</p>
            </div>
          </div>

          <div className={styles.quoteBox}>
            <p className={styles.quoteText}>
              “Netcoder’s timeline, design quality, and honest engineering stand out. They built our
              website and boosted real inquiries fast.”
            </p>
            <p className={styles.quoteAuthor}>— Netcoder Studio Partners, Dharamshala</p>
          </div>
        </div>
      </section>

      {/* 5. Services Grid */}
      <section className={styles.servicesSection} id="services">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our Services</span>
          <h2 className={styles.sectionHeading}>Built to accelerate growth &amp; efficiency</h2>
          <p className={styles.sectionSub}>
            Click any service card to explore exact technologies, deliverables, and timelines.
          </p>

          <div className={styles.servicesGrid}>
            {SERVICES.map((svc) => {
              const Icon = svc.Icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  className={styles.serviceCard}
                  onClick={() => setActiveService(svc)}
                >
                  <div className={styles.serviceCardTop}>
                    <span className={styles.whyIcon} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <Sparkles size={14} color="#cbd5e1" aria-hidden="true" />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <span className={styles.cardLink}>
                    Explore tech &amp; details <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Technologies We Work With */}
      <section className={styles.techSection} id="tech">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Tech Stack</span>
          <h2 className={styles.sectionHeading} style={{ marginInline: "auto" }}>
            Technologies we work with
          </h2>

          <div className={styles.techTabs} role="tablist" aria-label="Filter technologies">
            {TECH_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={techTab === tab}
                className={techTab === tab ? `${styles.techTab} ${styles.techTabActive}` : styles.techTab}
                onClick={() => setTechTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={styles.techGrid}>
            {visibleTech.map((t) => (
              <div key={t.name} className={styles.techItem}>
                <img src={t.logo} alt={t.name} loading="lazy" />
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Case Studies */}
      <section className={styles.casesSection} id="cases">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Portfolio &amp; Case Studies</span>
          <h2 className={styles.sectionHeading}>Featured Client Work &amp; Products</h2>
          <p className={styles.sectionSub}>
            Click any card to inspect the challenge, solution, deliverables, and measured outcomes.
          </p>

          <div className={styles.casesGrid}>
            {CASES.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={styles.caseCard}
                onClick={() => setActiveCase(c)}
              >
                <div className={styles.caseImg}>
                  <img src={c.image} alt={c.title} loading="lazy" />
                </div>
                <span className={styles.caseTag}>{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className={styles.cardLink}>
                  Open case study <ArrowRight size={13} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Reviews */}
      <section className={styles.reviewsSection} id="reviews">
        <div className={styles.container}>
          <div className={styles.reviewsHead}>
            <div>
              <span className={styles.eyebrow}>Client Feedback</span>
              <h2 className={styles.sectionHeading}>4.9 is our average rating</h2>
            </div>
            <span className={styles.ratingPill}>
              <span className={styles.stars}>★★★★★</span>
              <span>Verified Clients</span>
            </span>
          </div>

          <div className={styles.reviewsGrid}>
            {REVIEWS.map((r) => (
              <article key={r.role} className={styles.reviewCard}>
                <span className={styles.stars} aria-hidden="true">★★★★★</span>
                <p>“{r.quote}”</p>
                <div className={styles.reviewAuthor}>
                  <strong>{r.author}</strong>
                  <span>{r.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Think We're the Right Fit? */}
      <section className={styles.fitSection} id="contact">
        <div className={styles.container}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span className={styles.eyebrow}>Let&apos;s Collaborate</span>
            <h2 className={styles.sectionHeading}>Think We&apos;re the Right Fit?</h2>
          </div>

          <div className={styles.fitCard}>
            <div className={styles.fitFormCol}>
              <h3 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700 }}>
                Tell us about your project
              </h3>
              <form onSubmit={handleSubmit} className={styles.fitForm}>
                <input type="text" name="name" required placeholder="Your name" className={styles.input} />
                <input type="text" name="contact" required placeholder="Phone or work email" className={styles.input} />
                <textarea
                  name="message"
                  required
                  placeholder="Website, app, marketing, photoshoot, or ERP — tell us briefly"
                  className={`${styles.input} ${styles.textarea}`}
                />
                <button type="submit" className={styles.primaryBtn}>
                  Send Project Request <ArrowRight size={15} aria-hidden="true" />
                </button>
                {formDone && (
                  <p className={styles.formDone}>
                    Thanks! Our Netcoder studio team will reach out within a few hours.
                  </p>
                )}
              </form>
            </div>

            <div className={styles.fitInfoCol}>
              <h3>What happens next?</h3>
              <ul className={styles.fitList}>
                <li><Check size={16} /> 15-minute discovery &amp; goal review call</li>
                <li><Check size={16} /> Written roadmap &amp; fixed quote in 48 hrs</li>
                <li><Check size={16} /> Direct communication with engineers &amp; designers</li>
                <li><Check size={16} /> Full ownership of code, domain &amp; ad accounts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Bottom CTA */}
      <section className={styles.bottomCta}>
        <div className={styles.container}>
          <h2>Let&apos;s Transform Your Ideas into Digital Success!</h2>
          <Link href="/contact?source=services" className={styles.primaryBtn}>
            Get Started <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Service Detail Modal */}
      {activeService && (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true" onClick={() => setActiveService(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <span className={styles.caseTag}>{activeService.timeline}</span>
              <button type="button" className={styles.modalClose} aria-label="Close" onClick={() => setActiveService(null)}>
                <X size={16} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <h3 className={styles.modalTitle}>{activeService.title}</h3>
              <p className={styles.sectionSub}>{activeService.overview}</p>

              <h4 className={styles.modalSubHead}>Technologies &amp; Tools</h4>
              <div className={styles.modalChips}>
                {activeService.technologies.map((t) => (
                  <span key={t} className={styles.modalChip}>{t}</span>
                ))}
              </div>

              <h4 className={styles.modalSubHead}>Deliverables</h4>
              <ul style={{ margin: "0.4rem 0 1.25rem", padding: 0, listStyle: "none", display: "grid", gap: "0.45rem", fontSize: "0.88rem" }}>
                {activeService.deliverables.map((d) => (
                  <li key={d} style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                    <Check size={15} color="#ff5532" /> {d}
                  </li>
                ))}
              </ul>

              <Link href={`/contact?service=${activeService.id}`} className={styles.primaryBtn} onClick={() => setActiveService(null)}>
                Request a Quote <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Case Study Detail Modal */}
      {activeCase && (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true" onClick={() => setActiveCase(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <span className={styles.caseTag}>{activeCase.client}</span>
              <button type="button" className={styles.modalClose} aria-label="Close" onClick={() => setActiveCase(null)}>
                <X size={16} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <h3 className={styles.modalTitle}>{activeCase.title}</h3>
              <p className={styles.sectionSub}>{activeCase.desc}</p>

              <div className={styles.modalStats}>
                {activeCase.stats.map((s) => (
                  <div key={s.label} className={styles.modalStatBox}>
                    <span className={styles.modalStatVal}>{s.value}</span>
                    <span className={styles.modalStatLbl}>{s.label}</span>
                  </div>
                ))}
              </div>

              <h4 className={styles.modalSubHead}>Challenge</h4>
              <p className={styles.sectionSub}>{activeCase.challenge}</p>

              <h4 className={styles.modalSubHead}>Solution</h4>
              <p className={styles.sectionSub}>{activeCase.solution}</p>

              <h4 className={styles.modalSubHead}>Deliverables</h4>
              <div className={styles.modalChips} style={{ marginBottom: "1.25rem" }}>
                {activeCase.deliverables.map((d) => (
                  <span key={d} className={styles.modalChip}>{d}</span>
                ))}
              </div>

              <Link href={`/contact?project=${activeCase.slug}`} className={styles.primaryBtn} onClick={() => setActiveCase(null)}>
                Start a Similar Project <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
