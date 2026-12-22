"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { contentService, type LearnerStoryItem } from "@/services/ContentService";
import styles from "./learner-stories.module.css";

const FALLBACK_STORIES: LearnerStoryItem[] = [
  {
    name: "Ananya",
    role: "Frontend Developer · Razorpay",
    poster: "/images/academy/alumni-ananya.jpg",
    video: "",
  },
  {
    name: "Rohan",
    role: "Data Analyst · Swiggy",
    poster: "/images/academy/mentor-sandeep.jpg",
    video: "",
  },
  {
    name: "Meera",
    role: "Growth Lead · Nykaa",
    poster: "/images/academy/alumni-meera.jpg",
    video: "",
  },
];

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  );
  return match?.[1] ?? null;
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

function getShortName(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0];
  return first || fullName;
}

export default function LearnerStories() {
  const [stories, setStories] = useState<LearnerStoryItem[]>(FALLBACK_STORIES);
  const [playingStory, setPlayingStory] = useState<LearnerStoryItem | null>(null);

  useEffect(() => {
    let active = true;
    void contentService.getLearnerStories(FALLBACK_STORIES).then((loaded) => {
      if (active && loaded.length > 0) {
        setStories(loaded.slice(0, 3));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!playingStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlayingStory(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playingStory]);

  const activeEmbedUrl = playingStory ? getEmbedUrl(playingStory.video) : null;

  return (
    <section className={styles.section} aria-labelledby="learner-stories-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.titleRow}>
            <h2 id="learner-stories-heading" className={styles.title}>
              Hear it From Our Learners
            </h2>
            <span className={styles.badge}>Testimonials</span>
          </div>
          <p className={styles.subtitle}>
            Netcoder alumni stories you can&apos;t afford to miss.
          </p>
        </div>

        <div className={styles.stageWrap}>
          <div className={styles.dotBand} aria-hidden="true" />

          <div className={styles.reelRow}>
            {stories.map((story, idx) => {
              const hasVideo = Boolean(story.video && story.video.trim());
              const poster = resolvePoster(story);

              return (
                <article
                  key={story.id ?? `${story.name}-${idx}`}
                  className={styles.card}
                  onClick={() => {
                    if (hasVideo) {
                      setPlayingStory(story);
                    }
                  }}
                >
                  <img
                    src={poster}
                    alt={story.name}
                    className={styles.poster}
                    loading="lazy"
                  />
                  <span className={styles.shade} aria-hidden="true" />

                  <button
                    type="button"
                    disabled={!hasVideo}
                    aria-label={hasVideo ? `Play video from ${story.name}` : story.name}
                    className={styles.playBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hasVideo) {
                        setPlayingStory(story);
                      }
                    }}
                  >
                    <Play className={styles.playIcon} />
                  </button>

                  <div className={styles.nameTagWrap}>
                    <span className={styles.nameTag}>{getShortName(story.name)}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {playingStory && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Video story from ${playingStory.name}`}
          onClick={() => setPlayingStory(null)}
        >
          <div className={styles.modalDialog} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h3 className={styles.modalTitle}>{playingStory.name}</h3>
                <span className={styles.modalRole}>{playingStory.role}</span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setPlayingStory(null)}
                aria-label="Close video"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.playerWrap}>
              {activeEmbedUrl ? (
                <iframe
                  src={activeEmbedUrl}
                  title={playingStory.name}
                  className={styles.playerFrame}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={playingStory.video}
                  poster={resolvePoster(playingStory)}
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
