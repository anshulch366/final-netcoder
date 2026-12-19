"use client";

import { useId, useState } from "react";
import styles from "@/app/foundation-graphic/page.module.css";

export default function CurriculumTopic({ title, detail }: { title: string; detail: string }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <li className={`${styles.topic} ${open ? styles.topicOpen : ""}`}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div>
        <h3><button type="button" aria-expanded={open} aria-controls={contentId} onClick={() => setOpen(value => !value)}>{title}</button></h3>
        <div id={contentId} className={styles.topicDetail} aria-hidden={!open}><div><p>{detail}</p></div></div>
      </div>
    </li>
  );
}
