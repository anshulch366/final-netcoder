"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, Bookmark } from "lucide-react";
import { PageLink as Link } from "@/components/layout/PageTransition";
import styles from "./blog-2.module.css";

export interface BlogAuthor {
  name: string;
  role: string;
  avatar?: string;
}

export interface BlogCardItem {
  id?: string | number;
  meta: string;
  title: string;
  author: BlogAuthor;
  href?: string;
  variant?: "orange" | "white";
}

export interface Blog2Header {
  heading: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export interface Blog2Props {
  header: Blog2Header;
  posts: BlogCardItem[];
  className?: string;
}

export default function Blog2({ header, posts, className }: Blog2Props) {
  const isInternalCta = header.ctaHref.startsWith("/");

  const ctaContent = (
    <span className={styles.ctaLink}>
      <span>{header.ctaText}</span>
      <ArrowUpRight className={styles.ctaIcon} aria-hidden="true" />
    </span>
  );

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="blog-2-heading"
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="blog-2-heading" className={styles.heading}>
            {header.heading}
          </h2>
          <p className={styles.description}>{header.description}</p>
          {isInternalCta ? (
            <Link href={header.ctaHref}>{ctaContent}</Link>
          ) : (
            <a href={header.ctaHref}>{ctaContent}</a>
          )}
        </div>

        <div className={styles.grid}>
          {posts.map((post, index) => {
            const isOrange = post.variant ? post.variant === "orange" : index % 2 === 0;
            const cardClass = isOrange
              ? `${styles.card} ${styles.cardOrange}`
              : `${styles.card} ${styles.cardWhite}`;

            const card = (
              <article className={cardClass}>
                <div className={styles.topRow}>
                  <span className={styles.meta}>{post.meta}</span>
                  <Bookmark className={styles.bookmark} strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.title}>{post.title}</h3>
                    <ArrowRight className={styles.arrowIcon} strokeWidth={2.5} aria-hidden="true" />
                  </div>
                </div>

                <div className={styles.footerRow}>
                  <div className={styles.avatar}>
                    {post.author.avatar && post.author.avatar.startsWith("http") ? (
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className={styles.avatarImg}
                      />
                    ) : (
                      <span>{post.author.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className={styles.authorMeta}>
                    <span className={styles.authorName}>{post.author.name}</span>
                    <span className={styles.authorRole}>{post.author.role}</span>
                  </div>
                  <span className={styles.readPill}>Read</span>
                </div>
              </article>
            );

            const key = post.id ?? index;
            if (post.href) {
              return post.href.startsWith("/") ? (
                <Link key={key} href={post.href} className={styles.cardLink}>
                  {card}
                </Link>
              ) : (
                <a key={key} href={post.href} className={styles.cardLink}>
                  {card}
                </a>
              );
            }

            return <div key={key}>{card}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
