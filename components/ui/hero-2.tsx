"use client";

import React, { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";
import styles from "./hero-2.module.css";

export interface Hero2Props {
  eyebrow?: string;
  headline?: React.ReactNode;
  description?: string;
  subDescription?: string;
  brand?: React.ReactNode;
  showNav?: boolean;
  highlights?: Array<{ value: string; label: string }>;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  backgroundImage?: string;
  className?: string;
}

const DEMO_PROGRAMS = [
  "Full Stack & Native App Development",
  "Data Science, ML & AI",
  "Data Analytics (Power BI & SQL)",
  "UI/UX & Graphic Designing",
  "Cyber Security & Ethical Hacking",
  "Digital Marketing & SEO",
];

export function Hero2({
  eyebrow = "Netcoder Technology · Dharamshala & Online",
  headline = (
    <>
      Upgrade Your Future
      <br />
      with IT Skills
    </>
  ),
  description = "Learn Full Stack Development, UI/UX Design, Data Science, Cyber Security, and Digital Marketing with 1:1 mentorship, real industry projects, and placement support.",
  primaryCtaLabel = "Explore Courses",
  primaryCtaHref = "/courses",
  className,
}: Hero2Props) {
  const [mode, setMode] = useState<"Online" | "On-Campus">("Online");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(DEMO_PROGRAMS[0]);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateCallbackEnquiry({ name, phone, program })) {
      setError("Please enter your name and a valid 10-digit phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="hero-title"
    >
      {/* Full-bleed background image */}
      <img
        src="/site-assets/images/hero-vr-orange.jpg"
        alt=""
        aria-hidden="true"
        className={styles.bgImg}
      />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Side: White Copy Over Orange VR Background */}
          <div className={styles.left}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1 id="hero-title" className={styles.headline}>
              {headline}
            </h1>
            <p className={styles.description}>{description}</p>
            <div className={styles.leftBottom}>
              <a href={primaryCtaHref} className={styles.exploreBtn}>
                <span>{primaryCtaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <div className={styles.ratingPill}>
                <Star size={14} fill="#facc15" color="#facc15" aria-hidden="true" />
                <strong>4.9</strong>
                <span>· 45K+ Learners</span>
              </div>
            </div>
          </div>

          {/* Right Side: Clean White Modern Book a Free Demo Form */}
          <div className={styles.formCard}>
            <div className={styles.formHead}>
              <h2 className={styles.formTitle}>Book a Free Demo</h2>
              <p className={styles.formSubtitle}>
                Talk to a mentor and experience a live session before you enroll.
              </p>
            </div>

            {submitted ? (
              <div className={styles.success} role="status">
                <div className={styles.successIconWrap}>
                  <CheckCircle2 size={28} aria-hidden="true" />
                </div>
                <h3>You&apos;re All Set!</h3>
                <p>
                  Thanks, <strong>{name}</strong>. Our team will reach out on{" "}
                  <strong>{phone}</strong> to schedule your <strong>{mode}</strong> demo for{" "}
                  <strong>{program}</strong>.
                </p>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => {
                    setName("");
                    setPhone("");
                    setSubmitted(false);
                  }}
                >
                  Book Another Demo
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.modeToggle} role="group" aria-label="Learning mode">
                  {(["Online", "On-Campus"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={mode === opt}
                      onClick={() => setMode(opt)}
                      className={
                        mode === opt ? `${styles.modeBtn} ${styles.modeBtnActive}` : styles.modeBtn
                      }
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className={styles.field}>
                  <label htmlFor="bg-hero-name">Full Name</label>
                  <input
                    id="bg-hero-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => {
                      setName(sanitizeNameInput(e.target.value));
                      if (error) setError("");
                    }}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="bg-hero-phone">Phone Number</label>
                  <input
                    id="bg-hero-phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(sanitizePhoneInput(e.target.value));
                      if (error) setError("");
                    }}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="bg-hero-course">Select Course</label>
                  <select
                    id="bg-hero-course"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  >
                    {DEMO_PROGRAMS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className={styles.error} role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className={styles.submitBtn}>
                  <span>Book Free Demo</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <p className={styles.note}>Free session · No spam · Quick mentor callback</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero2;
