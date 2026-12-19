"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import styles from "./announcement-3.module.css";

export interface Announcement3Props {
  message?: string;
  ctaLabel?: string;
  ctaHref?: string;
  storageKey?: string;
}

export default function Announcement3({
  message = "New batches for Full Stack AI, Data Science & UI/UX are now open — book your free demo",
  ctaLabel = "Join now",
  ctaHref = "/contact",
  storageKey = "netcoder_announcement_3_dismissed",
}: Announcement3Props) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(storageKey) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [storageKey]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  if (dismissed) return null;

  return (
    <div className={styles.bar} role="region" aria-label="Announcement">
      <div className={styles.inner}>
        <span className={styles.message}>{message}</span>
        <div className={styles.ctaGroup}>
          <span className={styles.dot} aria-hidden="true" />
          <Link href={ctaHref} className={styles.ctaBtn}>
            <span>{ctaLabel}</span>
            <ArrowRight className={styles.ctaIcon} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss announcement"
        className={styles.closeBtn}
      >
        <X className={styles.closeIcon} aria-hidden="true" />
      </button>
    </div>
  );
}
