"use client";

import React from "react";
import { Quote } from "lucide-react";
import styles from "./testimonials-4.module.css";

export interface TestimonialItem {
  name: string;
  role: string;
  avatar?: string;
  content: string;
}

export interface TestimonialStat {
  value: string;
  label: string;
}

export interface Testimonials4Props {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  stats?: TestimonialStat[];
  testimonials: TestimonialItem[];
  className?: string;
}

export function Testimonials4({
  eyebrow = "Placed Students",
  title,
  description,
  stats = [],
  testimonials,
  className,
}: Testimonials4Props) {
  // Duplicate items so the seamless vertical marquee loops cleanly
  const loopItems = [...testimonials, ...testimonials];

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="testimonials-4-heading"
    >
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            {eyebrow && (
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>{eyebrow}</span>
              </span>
            )}

            <h2 id="testimonials-4-heading" className={styles.title}>
              {title}
            </h2>

            <p className={styles.description}>{description}</p>

            {stats.length > 0 && (
              <div className={styles.statRow}>
                {stats.map((stat) => (
                  <div key={stat.label} className={styles.statItem}>
                    <span className={styles.statValue}>{stat.value}</span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.marqueeWrap} aria-label="Placed student stories">
            <div className={styles.fadeTop} aria-hidden="true" />
            <div className={styles.marqueeTrack}>
              {loopItems.map((testimonial, index) => {
                const initials = testimonial.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2);

                return (
                  <article
                    key={`${testimonial.name}-${index}`}
                    className={styles.card}
                    aria-hidden={index >= testimonials.length}
                  >
                    <div className={styles.cardTop}>
                      <div className={styles.authorGroup}>
                        <div className={styles.avatar}>
                          {testimonial.avatar ? (
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className={styles.avatarImg}
                            />
                          ) : (
                            <span>{initials}</span>
                          )}
                        </div>
                        <div className={styles.authorText}>
                          <span className={styles.authorName}>{testimonial.name}</span>
                          <span className={styles.authorRole}>{testimonial.role}</span>
                        </div>
                      </div>
                      <Quote className={styles.quoteIcon} aria-hidden="true" />
                    </div>
                    <p className={styles.quoteText}>&ldquo;{testimonial.content}&rdquo;</p>
                  </article>
                );
              })}
            </div>
            <div className={styles.fadeBottom} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials4;
