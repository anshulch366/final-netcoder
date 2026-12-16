"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircleIcon } from "./AcademyIcons";
import styles from "@/app/home.module.css";
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  validateCallbackEnquiry,
} from "@/services/CallbackEnquiryService";

interface CallbackModalProps {
  open: boolean;
  heading: string;
  initialProgram: string;
  onClose: () => void;
}

export default function CallbackModal({
  open,
  heading,
  initialProgram,
  onClose,
}: CallbackModalProps) {
  const [program, setProgram] = useState(initialProgram);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setProgram(initialProgram);
  }, [initialProgram]);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validateCallbackEnquiry({ name, phone, program })) return;
    setSubmitted(true);
  }

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modalCard}>
        <div className={styles.modalHead}>
          <h3 id="callback-modal-title">{heading}</h3>
          <button
            type="button"
            className={styles.modalCloseBtn}
            onClick={onClose}
            aria-label="Close callback dialog"
          >
            &times;
          </button>
        </div>

        {submitted ? (
          <div className={styles.formSuccessBox} role="status">
            <div className={styles.successHeader}>
              <CheckCircleIcon className={styles.iconMd} />
              <h3>Request Received!</h3>
            </div>
            <p>
              Thank you, {name}. Our Netcoder mentor desk will call you at {phone} regarding{" "}
              <strong>{program}</strong>.
            </p>
            <div className={styles.successActions}>
              <Link href="/login" className={styles.btnPrimarySm} onClick={onClose}>
                Go to Student LMS &rarr;
              </Link>
              <button type="button" className={styles.btnSecondarySm} onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className={styles.modalSubtitle}>
              Speak with a Netcoder academic counselor for syllabus details, batch timings, and scholarship options.
            </p>
            <form onSubmit={handleSubmit} className={styles.demoForm}>
              <div className={styles.formField}>
                <label htmlFor="modal-name">Full Name</label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(sanitizeNameInput(e.target.value))}
                />
              </div>
              <div className={styles.formField}>
                <label htmlFor="modal-phone">Phone Number (+91)</label>
                <input
                  id="modal-phone"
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
              <div className={styles.formField}>
                <label htmlFor="modal-program">Program</label>
                <select
                  id="modal-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                >
                  <option>Full Stack with AI Engineering</option>
                  <option>Data Science &amp; Analytics</option>
                  <option>Digital Marketing</option>
                  <option>Cyber Security</option>
                  <option>Graphic Design</option>
                </select>
              </div>
              <button type="submit" className={styles.btnPrimaryFull}>
                Submit Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
