"use client";

import { Search } from "lucide-react";
import { motion, type Variants } from "motion/react";
import styles from "./hero-18.module.css";

export interface Hero18NavLink {
  label: string;
  href: string;
}

export interface Hero18Props {
  brandName?: string;
  navLinks?: Hero18NavLink[];
  showNav?: boolean;
  eyebrow?: string;
  headingPrefix?: string;
  headingMiddle?: string;
  headingHighlight?: string;
  description?: string;
  searchPlaceholder?: string;
  searchButtonLabel?: string;
  searchAction?: string;
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImage?: string;
}

const navLinksDefault: Hero18NavLink[] = [
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.12,
    },
  },
};

const navVariants: Variants = {
  hidden: { opacity: 0, y: -14, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.7, bounce: 0 },
  },
};

const skylightVariants: Variants = {
  hidden: { opacity: 0, y: -18, scale: 0.96, filter: "blur(12px)" },
  visible: {
    opacity: 0.9,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 1.05, bounce: 0 },
  },
};

const riseVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.75, bounce: 0 },
  },
};

const formVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.85, bounce: 0 },
  },
};

export default function Hero18({
  brandName = "Netcoder",
  navLinks = navLinksDefault,
  showNav = false,
  eyebrow = "Netcoder Technology · Dharamshala & Online",
  headingPrefix = "Upgrade your future",
  headingMiddle = "with",
  headingHighlight = "IT Skills",
  description = "Build in-demand skills with hands-on courses, 1:1 mentor guidance, and live projects shaped around real industry work.",
  searchPlaceholder = "Search courses (Python, UI/UX...)",
  searchButtonLabel = "Explore",
  searchAction = "/courses",
  ctaLabel = "Book a call",
  ctaHref = "/contact",
  backgroundImage = "/site-assets/images/hero-18-bg.avif",
}: Hero18Props) {
  return (
    <section className={styles.section} aria-labelledby="hero-title">
      <motion.div
        className={styles.inner}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <motion.img
          variants={skylightVariants}
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className={styles.bgImage}
        />
        <div className={styles.bgOverlay} aria-hidden="true" />

        {showNav && (
          <motion.nav variants={navVariants} className={styles.nav} aria-label="Hero navigation">
            <a href="/" className={styles.brand}>
              <span className={styles.brandDot} aria-hidden="true" />
              <span>{brandName}</span>
            </a>

            <div className={styles.navLinks}>
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              ))}
            </div>

            <a href={ctaHref} className={styles.navCta}>
              {ctaLabel}
            </a>
          </motion.nav>
        )}

        <div className={styles.content}>
          {eyebrow && (
            <motion.p variants={riseVariants} className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>{eyebrow}</span>
            </motion.p>
          )}

          <motion.h1 id="hero-title" variants={riseVariants} className={styles.heading}>
            <span className={styles.headingLine}>{headingPrefix}</span>
            <span className={styles.headingLine}>
              {headingMiddle}{" "}
              <span className={styles.headingHighlight}>{headingHighlight}</span>
            </span>
          </motion.h1>

          <motion.p variants={riseVariants} className={styles.description}>
            {description}
          </motion.p>

          <motion.form
            variants={formVariants}
            action={searchAction}
            className={styles.searchForm}
            role="search"
          >
            <label className={styles.srOnly} htmlFor="hero-18-search">
              Search Netcoder courses
            </label>
            <Search className={styles.searchIcon} aria-hidden="true" />
            <input
              id="hero-18-search"
              name="q"
              type="search"
              placeholder={searchPlaceholder}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
              {searchButtonLabel}
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
