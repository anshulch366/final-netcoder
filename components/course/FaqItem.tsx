"use client";

import { useId, useState } from "react";
import styles from "@/app/foundation-graphic/page.module.css";

export default function FaqItem({
  question,
  answer,
  defaultOpen = false,
  open: controlledOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: () => void;
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const answerId = useId();
  return <div className={styles.faqItem}>
    <button
      className={styles.faqButton}
      type="button"
      aria-expanded={open}
      aria-controls={answerId}
      onClick={() => onToggle ? onToggle() : setInternalOpen((current) => !current)}
    >
      {question}<span className={`${styles.faqPlus} ${open ? styles.faqPlusOpen : ""}`} aria-hidden="true">+</span>
    </button>
    <div id={answerId} className={`${styles.faqAnswer} ${open ? styles.faqAnswerOpen : ""}`} aria-hidden={!open}>
      <div><p>{answer}</p></div>
    </div>
  </div>;
}
