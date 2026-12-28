"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Code2,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";
import styles from "./contact.module.css";

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://phplaravel-1264585-6836193.cloudwaysapps.com/api/v1"
).replace(/\/+$/, "");

const PRIMARY_OPTIONS = [
  {
    id: "on-campus",
    title: "On-Campus Learning",
    desc: "Classroom IT training in Dharamshala & Kangra.",
    icon: GraduationCap,
  },
  {
    id: "online",
    title: "Online Learning",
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
    title: "Industrial Learning",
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
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedArea, setSelectedArea] = useState<string>("on-campus");
  const [selectedItem, setSelectedItem] = useState<string>(ON_CAMPUS_COURSES[0]);
  const [timeline, setTimeline] = useState<string>("Immediately");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = window.setInterval(() => {
      setResendTimer((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [resendTimer]);

  const activeCategoryLabel =
    PRIMARY_OPTIONS.find((o) => o.id === selectedArea)?.title || "On-Campus Learning";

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

  const requestOtp = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!validateCallbackEnquiry({ name, phone, program: selectedItem })) {
      setErrorMsg("Please enter a valid name and 10-digit phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/public/contact/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          category: activeCategoryLabel,
          item: selectedItem,
          timeline,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });
      const json = (await res.json()) as { message?: string };
      if (!res.ok) {
        setErrorMsg(json.message || "Could not send verification email. Please try again.");
        return;
      }
      setInfoMsg(`Verification code sent to ${email.trim()}`);
      setResendTimer(45);
      setOtp("");
      setStep(4);
    } catch {
      setErrorMsg("Network error sending OTP. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDetailsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void requestOtp();
  };

  const handleVerifyOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    if (otp.replace(/\D/g, "").length !== 6) {
      setErrorMsg("Please enter the 6-digit verification code from your email.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/public/contact/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.replace(/\D/g, ""),
        }),
      });
      const json = (await res.json()) as { message?: string };
      if (!res.ok) {
        setErrorMsg(json.message || "Invalid or expired verification code.");
        return;
      }
      setStep(5);
    } catch {
      setErrorMsg("Network error verifying OTP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const progressWidth = `${Math.min(100, (step / 4) * 100)}%`;

  return (
    <main className={styles.shell}>
      <div className={styles.layoutGrid}>
        {/* Left Floating Card: Get in Touch */}
        <aside className={styles.sidebarCard} aria-label="Contact information">
          <div>
            <div className={styles.sidebarHead}>
              <h2>Get in Touch</h2>
              <p>We&apos;re here to help you in your learning journey.</p>
              <span className={styles.headBar} aria-hidden="true" />
            </div>

            <div className={styles.infoList}>
              <a href="mailto:infoo@netcoder.in" className={styles.infoRow}>
                <span className={styles.infoIconCircle}>
                  <MessageCircle size={19} aria-hidden="true" />
                </span>
                <div className={styles.infoText}>
                  <h3>Email us</h3>
                  <p>Our friendly team is here.</p>
                  <strong>infoo@netcoder.in</strong>
                </div>
                <span className={styles.infoChevron} aria-hidden="true">
                  <ChevronRight size={15} />
                </span>
              </a>

              <div className={styles.infoRow}>
                <span className={styles.infoIconCircle}>
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div className={styles.infoText}>
                  <h3>Campus &amp; Office</h3>
                  <p>Dharamshala, Kangra<br />Himachal Pradesh, India</p>
                </div>
                <span className={styles.infoChevron} aria-hidden="true">
                  <ChevronRight size={15} />
                </span>
              </div>

              <a href="tel:+919816732055" className={styles.infoRow}>
                <span className={styles.infoIconCircle}>
                  <Phone size={19} aria-hidden="true" />
                </span>
                <div className={styles.infoText}>
                  <h3>Phone</h3>
                  <p>Mon–Sat from 9am to 6pm.</p>
                  <strong>+91 98167 32055</strong>
                </div>
                <span className={styles.infoChevron} aria-hidden="true">
                  <ChevronRight size={15} />
                </span>
              </a>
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
            <a href="mailto:infoo@netcoder.in" aria-label="Email">
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </aside>

        {/* Right Floating Card: Interactive 4-Step Flow */}
        <section className={styles.mainCard}>
          <div className={styles.decorRingTopRight} aria-hidden="true" />
          <div className={styles.decorRingBottomLeft} aria-hidden="true" />

          <div className={styles.stage}>
            {step <= 4 && (
              <div className={styles.topProgressBar} aria-label={`Step ${step} of 4`}>
                <div className={styles.topProgressFill} style={{ width: progressWidth }} />
              </div>
            )}

            {step === 1 && (
              <>
                <h1 className={styles.stepTitle}>
                  How would you like to <span className={styles.titleAccent}>get started?</span>
                </h1>
                <p className={styles.stepSub}>
                  Choose an education path, or tell us about the service you need.
                </p>

                <div className={styles.contactTabs} role="group" aria-label="Inquiry type">
                  <button
                    type="button"
                    aria-pressed={selectedArea !== "services"}
                    className={selectedArea !== "services" ? styles.contactTabActive : styles.contactTab}
                    onClick={() => {
                      if (selectedArea === "services") handleSelectArea("on-campus");
                    }}
                  >
                    Education
                  </button>
                  <button
                    type="button"
                    aria-pressed={selectedArea === "services"}
                    className={selectedArea === "services" ? styles.contactTabActive : styles.contactTab}
                    onClick={() => {
                      handleSelectArea("services");
                      setStep(2);
                    }}
                  >
                    Services <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>

                {selectedArea !== "services" && (
                  <div className={styles.educationToggle} role="group" aria-label="Choose a learning mode">
                    {PRIMARY_OPTIONS.filter((option) => option.id !== "services").map((option) => {
                      const active = selectedArea === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          className={active ? styles.educationChoiceActive : styles.educationChoice}
                          onClick={() => handleSelectArea(option.id)}
                        >
                          {option.title.replace(" Learning", "")}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className={styles.actionRow}>
                  <button type="button" className={styles.btnPrimary} onClick={() => setStep(2)}>
                    Continue <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className={styles.stepTitle}>
                  {activeMeta.label.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className={styles.titleAccent}>{activeMeta.label.split(" ").slice(-1)}</span>
                </h1>
                <p className={styles.stepSub}>{activeMeta.subtitle}</p>

                <div className={styles.formBox}>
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
                  <button
                    type="button"
                    className={styles.btnBack}
                    onClick={() => {
                      if (selectedArea === "services") handleSelectArea("on-campus");
                      setStep(1);
                    }}
                  >
                    Back
                  </button>
                  <button type="button" className={styles.btnPrimary} onClick={() => setStep(3)}>
                    Continue <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h1 className={styles.stepTitle}>
                  Your Personal <span className={styles.titleAccent}>Details</span>
                </h1>
                <p className={styles.stepSub}>
                  We&apos;ll send a quick 6-digit OTP to your email to verify and submit your inquiry.
                </p>

                <form onSubmit={handleDetailsSubmit} className={styles.formBox}>
                  {errorMsg && (
                    <p className={styles.errorBanner} role="alert">
                      {errorMsg}
                    </p>
                  )}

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
                    <label htmlFor="contact-email">Email Address (for OTP) *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                    <label htmlFor="contact-message">Message (Optional)</label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Batch preference, project details, or questions..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className={styles.actionRow}>
                    <button type="button" className={styles.btnBack} onClick={() => setStep(2)}>
                      Back
                    </button>
                    <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                      {submitting ? "Sending OTP..." : "Send OTP & Continue"}
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </>
            )}

            {step === 4 && (
              <>
                <span className={styles.otpIconWrap}>
                  <ShieldCheck size={28} aria-hidden="true" />
                </span>
                <h1 className={styles.stepTitle}>
                  Verify Your <span className={styles.titleAccent}>Email</span>
                </h1>
                <p className={styles.stepSub}>
                  {infoMsg || `Enter the 6-digit code sent to ${email}.`}
                </p>

                <form onSubmit={handleVerifyOtp} className={styles.formBox}>
                  {errorMsg && (
                    <p className={styles.errorBanner} role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <div className={styles.field}>
                    <label htmlFor="contact-otp">6-Digit Verification Code</label>
                    <input
                      id="contact-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      required
                      placeholder="• • • • • •"
                      className={styles.otpInput}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    />
                  </div>

                  <div className={styles.resendRow}>
                    {resendTimer > 0 ? (
                      <span>Resend code in {resendTimer}s</span>
                    ) : (
                      <button
                        type="button"
                        className={styles.resendBtn}
                        disabled={submitting}
                        onClick={() => void requestOtp()}
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  <div className={styles.actionRow}>
                    <button type="button" className={styles.btnBack} onClick={() => setStep(3)}>
                      Back
                    </button>
                    <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                      {submitting ? "Verifying..." : "Verify & Submit"}
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </>
            )}

            {step === 5 && (
              <div className={styles.successCard} role="status">
                <span className={styles.successIcon}>
                  <CheckCircle2 size={34} aria-hidden="true" />
                </span>
                <h2>Email Verified &amp; Submitted!</h2>
                <p>
                  Thank you, <strong>{name}</strong>. A confirmation email has been sent to{" "}
                  <strong>{email}</strong>. Our Netcoder team will reach you on{" "}
                  <strong>+91 {phone}</strong> regarding <strong>{selectedItem}</strong> ({timeline}).
                </p>
                <div className={styles.actionRow} style={{ marginTop: "0.75rem" }}>
                  <button
                    type="button"
                    className={styles.btnBack}
                    onClick={() => {
                      setStep(1);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                      setOtp("");
                      setErrorMsg(null);
                      setInfoMsg(null);
                      handleSelectArea("on-campus");
                    }}
                  >
                    New Inquiry
                  </button>
                  <Link href="/courses" className={styles.btnPrimary}>
                    Explore Courses <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
