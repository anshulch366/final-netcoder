"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PageLink as Link } from "@/components/layout/PageTransition";
import styles from "./footer-13.module.css";

export interface Footer13Link {
  label: string;
  href: string;
}

export interface Footer13Column {
  title: string;
  links: Footer13Link[];
}

export interface Footer13SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface Footer13BottomLink {
  label: string;
  href: string;
}

export interface Footer13Props {
  heroSrc?: string;
  heroAlt?: string;
  brandName?: string;
  brandLocation?: string;
  columns: Footer13Column[];
  emailPlaceholder?: string;
  subscribeLabel?: string;
  subscribeTagline?: string;
  onSubscribe?: (email: string) => void;
  copyright?: string;
  socialLinks: Footer13SocialLink[];
  bottomLinks?: Footer13BottomLink[];
}

const heroVariant: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const riseItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.65, bounce: 0 },
  },
};

const linkStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const linkItem: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.45, bounce: 0 },
  },
};

export function Footer13({
  heroSrc = "/site-assets/images/dharamshala-hills-footer.webp",
  heroAlt = "Illustrated sunset panorama of the Dharamshala hills and Dhauladhar mountain range",
  brandName = "Netcoder Technology",
  brandLocation = "Dharamshala, Himachal Pradesh · Classroom & Online",
  columns,
  emailPlaceholder = "Enter your email",
  subscribeLabel = "Subscribe",
  subscribeTagline = "Get updates on new batches, free workshops,\nand career resources from Netcoder.",
  onSubscribe,
  copyright,
  socialLinks,
  bottomLinks = [],
}: Footer13Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    onSubscribe?.(trimmed);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className={styles.footer}>
      {/* Full-width Dharamshala Hills Illustration */}
      <motion.div
        className={styles.heroWrap}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={heroVariant}
      >
        <img src={heroSrc} alt={heroAlt} className={styles.heroImage} />
        <div className={styles.heroFade} aria-hidden="true" />
      </motion.div>

      <motion.div
        className={styles.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
      >
        <div className={styles.topBorder}>
          <motion.div variants={riseItem} className={styles.brandRow}>
            <Link href="/" className={styles.brand}>
              <Image
                src="/site-assets/images/logo.webp"
                alt={brandName}
                width={220}
                height={80}
                className={styles.brandLogo}
              />
            </Link>
            {brandLocation && <span className={styles.brandLocation}>{brandLocation}</span>}
          </motion.div>

          <motion.nav variants={staggerContainer} className={styles.navGrid} aria-label="Footer links">
            {columns.map((column) => (
              <motion.div key={column.title} variants={riseItem}>
                <h3 className={styles.columnTitle}>{column.title}</h3>
                <motion.ul variants={linkStagger} className={styles.linkList}>
                  {column.links.map((item) => (
                    <motion.li key={item.label} variants={linkItem}>
                      {item.href.startsWith("/") ? (
                        <Link href={item.href} className={styles.link}>
                          {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className={styles.link}>
                          {item.label}
                        </a>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}

            <motion.div variants={riseItem} className={styles.subscribeCol}>
              <h3 className={styles.columnTitle}>Contact Us</h3>
              <form onSubmit={handleSubmit} className={styles.subscribeForm}>
                <div className={styles.subscribeRow}>
                  <label htmlFor="footer13-email" className={styles.srOnly}>
                    Email address
                  </label>
                  <input
                    id="footer13-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder={emailPlaceholder}
                    className={styles.emailInput}
                  />
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.96 }}
                    className={styles.subscribeBtn}
                  >
                    <span>{subscribeLabel}</span>
                    <ArrowRight className={styles.subscribeIcon} aria-hidden="true" />
                  </motion.button>
                </div>

                {submitted ? (
                  <p className={styles.subscribeStatus}>Thanks! We&apos;ll keep you posted with upcoming Netcoder updates.</p>
                ) : (
                  <p className={styles.subscribeTagline}>{subscribeTagline}</p>
                )}
              </form>
            </motion.div>
          </motion.nav>
        </div>

        <motion.div variants={riseItem} className={styles.bottomBar}>
          <p className={styles.copyright}>
            {copyright ?? `© ${new Date().getFullYear()} Netcoder Technology. All rights reserved.`}
          </p>

          <div className={styles.socials} aria-label="Social media">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                whileTap={{ scale: 0.94 }}
                className={styles.socialLink}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {bottomLinks.length > 0 && (
            <div className={styles.bottomLinks}>
              {bottomLinks.map((link) =>
                link.href.startsWith("/") ? (
                  <Link key={link.label} href={link.href} className={styles.bottomLink}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} className={styles.bottomLink}>
                    {link.label}
                  </a>
                )
              )}
            </div>
          )}
        </motion.div>
      </motion.div>

      <div className={styles.wordmarkBand} aria-hidden="true">
        <div className={styles.wordmarkGlow} />
        <span className={styles.wordmarkText}>Netcoder</span>
      </div>
    </footer>
  );
}

export default Footer13;
