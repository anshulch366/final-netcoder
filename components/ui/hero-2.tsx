"use client";

import React, { useState, type FormEvent } from "react";
import { motion, type Variants } from "motion/react";
import { ArrowRight, ArrowDown, CheckCircle2 } from "lucide-react";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";
import styles from "./hero-2.module.css";

export interface Hero2NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface Hero2SocialLink {
  label: string;
  href: string;
}

export interface Hero2Highlight {
  value: string;
  label: string;
}

export interface Hero2Props {
  brand?: React.ReactNode;
  showNav?: boolean;
  navLinks?: Hero2NavLink[];
  eyebrow?: string;
  headline?: React.ReactNode;
  description?: string;
  subDescription?: string;
  highlights?: Hero2Highlight[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  socialLinks?: Hero2SocialLink[];
  signInLabel?: string;
  signInHref?: string;
  backgroundImage?: string;
  scrollTargetSelector?: string;
  className?: string;
}

const DEFAULT_NAV: Hero2NavLink[] = [
  { label: "Home", href: "/", active: true },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DEFAULT_SOCIAL: Hero2SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/netcodertechnology?knvt=ZHBiYWxrdXN2ampw" },
  { label: "Facebook", href: "https://www.facebook.com/share/1A4aHPyWvY/?mibextid=wwXIfr" },
  { label: "YouTube", href: "https://youtube.com/@netcodertechnology?si=97WqnXpOxecOeqL7" },
];

const DEFAULT_HIGHLIGHTS: Hero2Highlight[] = [
  { value: "45,000+", label: "Learners trained" },
  { value: "1:1", label: "Mentor guidance" },
  { value: "100%", label: "Practical projects" },
  { value: "Career", label: "Placement support" },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};

export function Hero2({
  brand = "Netcoder",
  showNav = false,
  navLinks = DEFAULT_NAV,
  eyebrow = "Netcoder Technology · Dharamshala & Online",
  headline = (
    <>
      Upgrade Your Future
      <br />
      with <span className={styles.headlineAccent}>IT Skills</span>
    </>
  ),
  description = "Build career-ready expertise in Full Stack Development, UI/UX Design, Data Science, Cyber Security, and Digital Marketing with hands-on mentorship.",
  subDescription = "Learn in our Dharamshala classrooms or join live online batches — ship real industry projects, earn verified certifications, and grow with dedicated placement support.",
  highlights = DEFAULT_HIGHLIGHTS,
  primaryCtaLabel = "Explore Courses",
  primaryCtaHref = "/courses",
  secondaryCtaLabel = "Book a Free Demo",
  secondaryCtaHref = "/contact",
  socialLinks = DEFAULT_SOCIAL,
  signInLabel = "Sign in",
  signInHref = "/login",
  backgroundImage = "/site-assets/images/netcoder-hero-bg.webp",
  scrollTargetSelector,
  className,
}: Hero2Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("Full Stack with AI Engineering");
  const [submitted, setSubmitted] = useState(false);

  const handleDemoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateCallbackEnquiry({ name, phone, program })) return;
    setSubmitted(true);
  };

  const handleScrollDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    const heroSection = event.currentTarget.closest("section");
    if (scrollTargetSelector) {
      const target = document.querySelector(scrollTargetSelector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    const nextSection = heroSection?.nextElementSibling;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="hero-title"
    >
      {/* Clean Subtle Modern Backdrop (no background image) */}
      <div className={styles.bgLayer} aria-hidden="true">
        <div className={styles.cleanGlow} />
        <div className={styles.cleanGrid} />
      </div>

      {/* Optional Header / Navbar (off by default to avoid duplicating site header) */}
      {showNav && (
        <div className={styles.headerWrap}>
          <header className={styles.header}>
            <a href="/" className={styles.brand}>
              {typeof brand === "string" ? (
                <span className={styles.brandText}>
                  {brand}
                  <span className={styles.brandDot} />
                </span>
              ) : (
                brand
              )}
            </a>

            <nav className={styles.desktopNav} aria-label="Hero navigation">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={link.active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a href={signInHref} className={styles.signInBtn}>
              {signInLabel}
            </a>
          </header>
        </div>
      )}

      {/* Main 2-Column Content Area: Left Copy + Right Book Demo Form */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={styles.contentWrap}
      >
        <div className={styles.heroSplit}>
          <div className={styles.contentInner}>
            {eyebrow && (
              <motion.p variants={itemVariants} className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>{eyebrow}</span>
              </motion.p>
            )}

            <motion.h1 id="hero-title" variants={itemVariants} className={styles.headline}>
              {headline}
            </motion.h1>

            <motion.div variants={itemVariants} className={styles.descriptionGroup}>
              <p className={styles.description}>{description}</p>
              {subDescription && <p className={styles.subDescription}>{subDescription}</p>}
            </motion.div>

            <motion.div variants={itemVariants} className={styles.actions}>
              <a href={primaryCtaHref} className={styles.primaryCta}>
                <span>{primaryCtaLabel}</span>
                <ArrowRight className={styles.primaryIcon} aria-hidden="true" />
              </a>

              <a href={secondaryCtaHref} className={styles.secondaryCta}>
                <span>{secondaryCtaLabel}</span>
              </a>
            </motion.div>

            {highlights.length > 0 && (
              <motion.div variants={itemVariants} className={styles.highlightsGrid}>
                {highlights.map((item) => (
                  <div key={item.label} className={styles.highlightCard}>
                    <p className={styles.highlightValue}>{item.value}</p>
                    <p className={styles.highlightLabel}>{item.label}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right: Simple Modern Book Free Demo Form */}
          <motion.div variants={itemVariants} className={styles.demoCard}>
            {submitted ? (
              <div className={styles.demoSuccess} role="status">
                <span className={styles.demoSuccessIcon}>
                  <CheckCircle2 size={28} aria-hidden="true" />
                </span>
                <h3>Demo Request Received!</h3>
                <p>
                  Thank you, <strong>{name}</strong>. Our mentor team will call you at{" "}
                  <strong>+91 {phone}</strong> regarding <strong>{program}</strong>.
                </p>
                <button
                  type="button"
                  className={styles.demoResetBtn}
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                  }}
                >
                  Book Another Demo
                </button>
              </div>
            ) : (
              <>
                <div className={styles.demoCardHead}>
                  <span className={styles.demoBadge}>Free Counseling</span>
                  <h2>Book a Free Demo Class</h2>
                  <p>Get syllabus details, batch timings &amp; scholarship options.</p>
                </div>

                <form onSubmit={handleDemoSubmit} className={styles.demoForm}>
                  <div className={styles.demoField}>
                    <label htmlFor="hero-demo-name">Full Name</label>
                    <input
                      id="hero-demo-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(sanitizeNameInput(e.target.value))}
                    />
                  </div>

                  <div className={styles.demoField}>
                    <label htmlFor="hero-demo-phone">Phone Number (+91)</label>
                    <input
                      id="hero-demo-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Enter a 10-digit phone number"
                      required
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))}
                    />
                  </div>

                  <div className={styles.demoField}>
                    <label htmlFor="hero-demo-program">Interested Program</label>
                    <select
                      id="hero-demo-program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                    >
                      <option>Full Stack with AI Engineering</option>
                      <option>Data Science &amp; Analytics</option>
                      <option>Digital Marketing</option>
                      <option>Cyber Security &amp; Ethical Hacking</option>
                      <option>Graphic &amp; UI/UX Design</option>
                    </select>
                  </div>

                  <button type="submit" className={styles.demoSubmitBtn}>
                    <span>Book Free Demo</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>

                  <p className={styles.demoNote}>
                    No spam. 100% free career guidance call.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.8 }}
        className={styles.bottomBar}
      >
        <div className={styles.socials}>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={styles.socialLink}
            >
              {social.label}
            </a>
          ))}
        </div>

        <button type="button" onClick={handleScrollDown} className={styles.scrollIndicator}>
          <span>Scroll to Discover</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <ArrowDown className={styles.scrollIcon} strokeWidth={1.5} />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}

export default Hero2;
