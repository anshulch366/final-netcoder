"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";
import styles from "./contact.module.css";

const PRIMARY_OPTIONS = [
  {
    id: "on-campus",
    title: "On-Campus Courses",
    desc: "Classroom IT training in Dharamshala & Kangra.",
    icon: GraduationCap,
  },
  {
    id: "online",
    title: "Online Courses",
    desc: "Live online cohorts with placement support.",
    icon: Laptop,
  },
  {
    id: "services",
    title: "Services",
    desc: "Websites, apps, UI/UX, SEO & digital growth.",
    icon: Code2,
  },
  {
    id: "industrial",
    title: "Industrial Training",
    desc: "6-week / 6-month live project internships.",
    icon: Briefcase,
  },
] as const;

const ON_CAMPUS_COURSES = [
  "Full Stack Web Development",
  "MERN Stack Development",
  "MEAN Stack Development",
  "Web Designing",
  "Foundation Graphic Design",
  "Graphic & Web Designing",
  "UI & UX Design",
  "2D / 3D Animation",
  "Motion Graphics",
  "Digital Content Creator",
  "Data Science & Machine Learning",
  "Data Science & Business Analytics",
  "Data Analytics",
  "Cyber Security",
  "Ethical Hacking",
  "Software Engineering with Python",
  "Digital Marketing",
  "Social Media Marketing",
  "SEO Course",
  "DevOps Course",
  "AutoCAD",
  "PHP Training",
  "WordPress",
];

const ONLINE_COURSES = [
  "Full Stack & Native App Development Online",
  "Data Science & AI Online",
  "Data Analytics Online (Power BI & SQL)",
  "Digital Marketing Online",
  "Ethical Hacking Online",
];

const SERVICE_OPTIONS = [
  "Website Design & Development",
  "Custom Web / Mobile App Development",
  "UI/UX & Product Design",
  "SEO, AEO & GEO Growth",
  "Social Media & Paid Ads",
  "Branding, Graphics & Video Editing",
];

const INDUSTRIAL_OPTIONS = [
  "6-Week Industrial Training (Full Stack / Python)",
  "6-Month Industrial Training + Live Project",
  "Data Science & AI Internship",
  "UI/UX & Graphic Design Internship",
  "Digital Marketing Internship",
  "Cyber Security Lab Training",
];

export default function ContactClient() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedArea, setSelectedArea] = useState<string>("on-campus");
  const [selectedItem, setSelectedItem] = useState<string>(ON_CAMPUS_COURSES[0]);
  const [timeline, setTimeline] = useState<string>("Immediately");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const activeMeta = (() => {
    if (selectedArea === "online") {
      return {
        label: "Select Online Course",
        items: ONLINE_COURSES,
        subtitle: "Choose your live online mentorship program.",
      };
    }
    if (selectedArea === "services") {
      return {
        label: "Select Service Needed",
        items: SERVICE_OPTIONS,
        subtitle: "Tell us which digital or development service you need.",
      };
    }
    if (selectedArea === "industrial") {
      return {
        label: "Select Industrial Training Track",
        items: INDUSTRIAL_OPTIONS,
        subtitle: "Pick your preferred internship or project training duration.",
      };
    }
    return {
      label: "Select On-Campus Course",
      items: ON_CAMPUS_COURSES,
      subtitle: "Choose your classroom course at Netcoder Dharamshala.",
    };
  })();

  const handleSelectArea = (id: string) => {
    setSelectedArea(id);
    if (id === "online") setSelectedItem(ONLINE_COURSES[0]);
    else if (id === "services") setSelectedItem(SERVICE_OPTIONS[0]);
    else if (id === "industrial") setSelectedItem(INDUSTRIAL_OPTIONS[0]);
    else setSelectedItem(ON_CAMPUS_COURSES[0]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const programLabel = selectedItem || selectedArea;
    if (!validateCallbackEnquiry({ name, phone, program: programLabel })) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setStep(4);
    }, 350);
  };

  return (
    <main className={styles.shell}>
      {/* Left Brand & Direct Contact Sidebar */}
      <aside className={styles.sidebar} aria-label="Contact information">
        <div>
          <Link href="/" className={styles.brandMarkRow}>
            <span>Netcoder</span>
            <span className={styles.brandDot} aria-hidden="true" />
          </Link>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span className={styles.infoIconBox}>
                <MessageCircle size={19} aria-hidden="true" />
              </span>
              <div>
                <h2>Chat to us</h2>
                <p>Our friendly team is here to help.</p>
                <a href="mailto:info@netcoder.in" className={styles.infoValue}>
                  info@netcoder.in
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIconBox}>
                <MapPin size={19} aria-hidden="true" />
              </span>
              <div>
                <h2>Campus &amp; Office</h2>
                <p>Come say hello at our Dharamshala HQ.</p>
                <span className={styles.infoValue}>
                  Dharamshala, Kangra
                  <br />
                  Himachal Pradesh, India
                </span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIconBox}>
                <Phone size={19} aria-hidden="true" />
              </span>
              <div>
                <h2>Phone</h2>
                <p>Mon–Sat from 9am to 6pm.</p>
                <a href="tel:+919816732055" className={styles.infoValue}>
                  +91 98167 32055
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.socialRow} aria-label="Social media links">
          <a
            href="https://www.facebook.com/share/1A4aHPyWvY/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/netcodertechnology?knvt=ZHBiYWxrdXN2ampw"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.7" cy="6.6" r=".8" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://youtube.com/@netcodertechnology?si=97WqnXpOxecOeqL7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
            </svg>
          </a>
          <a href="mailto:info@netcoder.in" aria-label="Email">
            <Mail size={16} aria-hidden="true" />
          </a>
        </div>
      </aside>

      {/* Right Multi-Step Interactive Stage */}
      <section className={styles.main}>
        <div className={styles.stage}>
          {step === 1 && (
            <>
              <h1 className={styles.stepTitle}>
                How can Netcoder help you today?
              </h1>
              <p className={styles.stepSub}>
                Choose one of our 4 tracks below to continue.
              </p>

              <div className={styles.optionGrid}>
                {PRIMARY_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedArea === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectArea(opt.id)}
                      className={`${styles.optionCard}${active ? ` ${styles.optionCardActive}` : ""}`}
                    >
                      <span className={styles.checkCircle} aria-hidden="true">
                        {active && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span className={styles.optionIcon}>
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <strong>{opt.title}</strong>
                      <small>{opt.desc}</small>
                    </button>
                  );
                })}
              </div>

              <div className={styles.actionRow}>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  onClick={() => setStep(2)}
                >
                  Continue <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className={styles.stepTitle}>{activeMeta.label}</h1>
              <p className={styles.stepSub}>{activeMeta.subtitle}</p>

              <div className={styles.formBox}>
                <div className={styles.field}>
                  <label htmlFor="contact-area">Category</label>
                  <select
                    id="contact-area"
                    value={selectedArea}
                    onChange={(e) => handleSelectArea(e.target.value)}
                  >
                    {PRIMARY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-item">{activeMeta.label}</label>
                  <select
                    id="contact-item"
                    value={selectedItem}
                    onChange={(e) => setSelectedItem(e.target.value)}
                  >
                    {activeMeta.items.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-timeline">When do you want to start?</label>
                  <select
                    id="contact-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="Immediately">Immediately</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="Next month">Next month</option>
                    <option value="Just exploring">Just exploring</option>
                  </select>
                </div>
              </div>

              <div className={styles.actionRow}>
                <button type="button" className={styles.btnBack} onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="button" className={styles.btnPrimary} onClick={() => setStep(3)}>
                  Continue <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className={styles.stepTitle}>How can we reach you?</h1>
              <p className={styles.stepSub}>
                Share your details and our Dharamshala team will get back within one working day.
              </p>

              <form onSubmit={handleSubmit} className={styles.formBox}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(sanitizeNameInput(e.target.value))}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-phone">Phone Number (+91) *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    required
                    placeholder="9816732055"
                    value={phone}
                    onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-message">Tell us more (Optional)</label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Batch timing preference, project scope, or questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className={styles.actionRow}>
                  <button type="button" className={styles.btnBack} onClick={() => setStep(2)}>
                    Back
                  </button>
                  <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                    {submitting ? "Sending..." : "Send Request"}
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </form>
            </>
          )}

          {step === 4 && (
            <div className={styles.successCard} role="status">
              <span className={styles.successIcon}>
                <CheckCircle2 size={30} aria-hidden="true" />
              </span>
              <h2>Request Received!</h2>
              <p>
                Thank you, <strong>{name}</strong>. Our Netcoder team will contact you on{" "}
                <strong>+91 {phone}</strong> regarding <strong>{selectedItem}</strong> ({timeline}).
              </p>
              <div className={styles.actionRow} style={{ maxWidth: 340, marginTop: "0.5rem" }}>
                <button
                  type="button"
                  className={styles.btnBack}
                  onClick={() => {
                    setStep(1);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    handleSelectArea("on-campus");
                  }}
                >
                  New Inquiry
                </button>
                <Link href="/courses" className={styles.btnPrimary}>
                  Explore Courses
                </Link>
              </div>
            </div>
          )}

          {/* Sleek Step Progress Indicator */}
          <div className={styles.progressDots} aria-label={`Step ${step} of 4`}>
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className={`${styles.dot}${step === n ? ` ${styles.dotActive}` : ""}`}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
