"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./announcement-6.module.css";

const STORAGE_KEY = "netcoder_cookie_consent";

export default function Announcement6() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
  };

  if (!visible) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Cookie preferences" aria-live="polite">
      <div className={styles.banner}>
        <div className={styles.grid}>
          <p className={styles.text}>
            This website uses cookies to enhance your experience, analyze traffic, and improve our
            services. Accepting cookies is optional but recommended. See our{" "}
            <Link href="/privacy-policy" className={styles.policyLink}>
              cookie &amp; privacy policy
            </Link>
            .
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className={styles.acceptBtn}
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className={styles.rejectBtn}
            >
              Reject all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
