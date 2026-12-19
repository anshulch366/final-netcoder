"use client";

import React from "react";
import { motion, type Variants } from "motion/react";
import { ArrowRight, ArrowDown, Play } from "lucide-react";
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
      with <span className={styles.headlineAccent}>IT Skills.</span>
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
  backgroundImage = "/site-assets/images/netcoder-hero-bg.jpg",
  scrollTargetSelector,
  className,
}: Hero2Props) {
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
      {/* Generated Background + Animated Shine, Glow & Subtle Grid */}
      <div className={styles.bgLayer} aria-hidden="true">
        <img src={backgroundImage} alt="" className={styles.bgImage} />
        <div className={styles.bgGlow} />
        <div className={styles.bgShine} />
        <div className={styles.bgGrid} />
        <div className={styles.bgWash} />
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

      {/* Main Content Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={styles.contentWrap}
      >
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
              <Play className={styles.playIcon} aria-hidden="true" />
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
