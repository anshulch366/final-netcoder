"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { contentService, type LearnerStoryItem } from "@/services/ContentService";
import styles from "./learner-stories.module.css";

const FALLBACK_STORIES: LearnerStoryItem[] = [
  {
    name: "Ananya Thakur",
    role: "Frontend Developer · Razorpay",
    poster: "/images/academy/alumni-ananya.jpg",
    video: "",
    quote: "Transitioned from college projects to shipping production React apps in 24 weeks.",
  },
  {
    name: "Rohan Katoch",
    role: "Data Analyst · Swiggy",
    poster: "/images/academy/mentor-sandeep.jpg",
    video: "",
    quote: "Built 12 SQL and Power BI dashboards with mentor critiques before placement.",
  },
  {
    name: "Meera Rana",
    role: "Growth Lead · Nykaa",
    poster: "/images/academy/alumni-meera.jpg",
    video: "",
    quote: "Managed real Meta and Google ad budgets during Netcoder’s live growth sprint.",
  },
];

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

function extractVimeoId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match?.[1] ?? null;
}

function getEmbedUrl(url: string): string | null {
  const yt = extractYouTubeId(url);
  if (yt) return `https://www.youtube.com/embed/${yt}?autoplay=1&rel=0`;
  const vimeo = extractVimeoId(url);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}?autoplay=1`;
  return null;
}

function resolvePoster(story: LearnerStoryItem): string {
  const yt = extractYouTubeId(story.video);
  if (story.poster && !story.poster.startsWith("/images/learners/")) {
    return story.poster;
  }
  if (yt) {
    return `https://img.youtube.com/vi/${yt}/hqdefault.jpg`;
  }
  return story.poster || "/images/academy/classroom-session.webp";
}

export default function LearnerStories() {
  const [stories, setStories] = useState<LearnerStoryItem[]>(FALLBACK_STORIES);
  const [activeStory, setActiveStory] = useState<LearnerStoryItem | null>(null);

  useEffect(() => {
    let active = true;
    void contentService.getLearnerStories(FALLBACK_STORIES).then((loaded) => {
      if (active && loaded.length > 0) {
        setStories(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStory(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStory]);

  const activeEmbedUrl = activeStory ? getEmbedUrl(activeStory.video) : null;

  return (
    <section className={styles.section} aria-labelledby="learner-stories-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>Video Stories</span>
          <h2 id="learner-stories-heading" className={styles.title}>
            Listen from our <span className={styles.accent}>learners</span>
          </h2>
          <p className={styles.subtitle}>
            Real video stories managed from the Netcoder Admin Dashboard — watch how students learned
            with mentors and got placed.
          </p>
        </div>

        <div className={styles.grid}>
          {stories.map((story, idx) => {
            const hasVideo = Boolean(story.video && story.video.trim());
            const poster = resolvePoster(story);

            return (
              <article key={story.id ?? `${story.name}-${idx}`} className={styles.card}>
                <button
                  type="button"
                  disabled={!hasVideo}
                  onClick={() => hasVideo && setActiveStory(story)}
                  className={styles.mediaBtn}
                  aria-label={hasVideo ? `Play video story from ${story.name}` : story.name}
                >
                  <img src={poster} alt={story.name} className={styles.poster} loading="lazy" />
                  <span className={styles.shade} aria-hidden="true" />
                  {hasVideo && (
                    <span className={styles.playCircle} aria-hidden="true">
                      <Play className={styles.playIcon} />
                    </span>
                  )}
                </button>

                <div className={styles.cardBody}>
                  <h3 className={styles.name}>{story.name}</h3>
                  <p className={styles.role}>{story.role}</p>
                  {story.quote && <p className={styles.quote}>&ldquo;{story.quote}&rdquo;</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeStory && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Video story from ${activeStory.name}`}
          onClick={() => setActiveStory(null)}
        >
          <div className={styles.modalDialog} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h3 className={styles.modalTitle}>{activeStory.name}</h3>
                <span className={styles.modalRole}>{activeStory.role}</span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setActiveStory(null)}
                aria-label="Close video"
              >
                <X size={18} />
              </button>
            </div>
            <div className={styles.playerWrap}>
              {activeEmbedUrl ? (
                <iframe
                  src={activeEmbedUrl}
                  title={activeStory.name}
                  className={styles.playerFrame}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeStory.video}
                  poster={resolvePoster(activeStory)}
                  controls
                  autoPlay
                  playsInline
                  className={styles.playerVideo}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
