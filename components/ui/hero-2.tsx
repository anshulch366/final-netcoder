"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { sanitizeNameInput, sanitizePhoneInput, validateCallbackEnquiry } from "@/services/CallbackEnquiryService";
import styles from "./hero-2.module.css";

export interface Hero2Props {
  eyebrow?: string;
  headline?: ReactNode;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  className?: string;
}

const PROGRAMS = ["Full Stack Development", "Web Designing", "Data Science, AI & Machine Learning", "Data Analytics", "UI/UX & Graphic Design", "Cyber Security", "Digital Marketing", "AutoCAD", "Help me choose a course"];

export function Hero2({
  eyebrow = "NETCODER TECHNOLOGY · DHARAMSHALA & ONLINE",
  headline = <>Learn the skills.<br />Build your <span>next chapter.</span></>,
  description = "Learn from industry mentors through practical training, live projects, internships, portfolio building, and placement preparation at Netcoder Technology.",
  primaryCtaLabel = "Explore Courses",
  primaryCtaHref = "/on-campus-courses",
  secondaryCtaLabel = "Talk to an Advisor",
  secondaryCtaHref = "/contact",
  className,
}: Hero2Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateCallbackEnquiry({ name, phone, program })) {
      setError("Enter your name, a 10-digit Indian mobile number and a course interest.");
      return;
    }
    setError("");
    const message = `Hello Netcoder Technology! I would like to enquire about a course.\nName: ${name.trim()}\nPhone: ${phone}\nCourse interest: ${program}`;
    window.location.assign(`https://wa.me/919816732055?text=${encodeURIComponent(message)}`);
  }

  return (
    <section className={[styles.section, className].filter(Boolean).join(" ")} aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id="hero-title" className={styles.headline}>{headline}</h1>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <Link href={primaryCtaHref} className={styles.primary}>{primaryCtaLabel}<ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href={secondaryCtaHref} className={styles.secondary}>{secondaryCtaLabel}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className={styles.learningNote}>
            <span className={styles.noteRule} aria-hidden="true" />
            <p>A place to learn, practise and make progress.<br /><strong>In Dharamshala. And wherever you are.</strong></p>
          </div>
        </div>

        <div className={styles.formCard}>
          <div className={styles.formHead}>
            <p className={styles.formEyebrow}>LET’S FIND YOUR NEXT STEP</p>
            <h2>Find the right course for you</h2>
            <p>Tell us a little about yourself. Ask our team about courses, batches and learning options.</p>
          </div>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="hero-name">Your name</label>
              <input id="hero-name" name="name" autoComplete="name" required maxLength={80} placeholder="Full name" value={name} onChange={(e) => { setName(sanitizeNameInput(e.target.value)); setError(""); }} />
            </div>
            <div className={styles.field}>
              <label htmlFor="hero-phone">Mobile number</label>
              <div className={styles.phoneField}><span aria-hidden="true">+91</span><input id="hero-phone" name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" required pattern="[0-9]{10}" maxLength={10} title="Enter a 10-digit Indian mobile number" aria-label="Mobile number, India +91" placeholder="10-digit mobile number" value={phone} onChange={(e) => { setPhone(sanitizePhoneInput(e.target.value)); setError(""); }} /></div>
            </div>
            <div className={styles.field}>
              <label htmlFor="hero-course">I’m interested in</label>
              <select id="hero-course" name="course" required value={program} onChange={(e) => { setProgram(e.target.value); setError(""); }}><option value="" disabled>Select a course</option>{PROGRAMS.map(item => <option key={item}>{item}</option>)}</select>
            </div>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <button className={styles.submit} type="submit">Enquire on WhatsApp<ArrowRight size={18} aria-hidden="true" /></button>
            <p className={styles.formNote}>Opens WhatsApp with your details. Review your message and tap Send to contact our team.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Hero2;
