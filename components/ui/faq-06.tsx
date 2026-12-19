"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import styles from "./faq-06.module.css";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Faq6Props {
  badge?: string;
  title: React.ReactNode;
  description?: string;
  faqs: FaqItem[];
  defaultOpenId?: string | null;
  className?: string;
}

export function Faq6({
  badge = "FAQ",
  title,
  description,
  faqs,
  defaultOpenId = null,
  className,
}: Faq6Props) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className={styles.wrapper}>
      <section
        className={className ? `${styles.section} ${className}` : styles.section}
        aria-labelledby="faq-title"
      >
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            {badge && (
              <span className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                <span>{badge}</span>
              </span>
            )}
            <h2 id="faq-title" className={styles.title}>
              {title}
            </h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>

          <div className={styles.rightCol}>
            <div className={styles.centerGuide} aria-hidden="true" />
            <div className={styles.list}>
              {faqs.map((faq, index) => {
                const isOpen = openId === faq.id;
                const panelId = `faq6-panel-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    className={isOpen ? `${styles.item} ${styles.itemOpen}` : styles.item}
                  >
                    <h3 className={styles.questionHeading}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(faq.id)}
                        className={styles.trigger}
                      >
                        <div className={styles.triggerLeft}>
                          <span className={styles.qIndex}>Q{index + 1}</span>
                          <span className={styles.questionText}>{faq.question}</span>
                        </div>
                        <span className={styles.iconBox} aria-hidden="true">
                          {isOpen ? (
                            <Minus className={styles.icon} strokeWidth={2.2} />
                          ) : (
                            <Plus className={styles.icon} strokeWidth={2.2} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className={styles.contentWrap}
                        >
                          <div className={styles.contentInner}>
                            <p className={styles.answer}>{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Faq6;
