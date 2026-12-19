"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  SyntheticEvent,
} from "react";
import gsap from "gsap";
import styles from "./learner-stories.module.css";
import { contentService } from "@/services/ContentService";

export type LearnerStory = {
  name: string;
  role: string;
  poster: string;
  video: string;
};

/* Yahan apne placed students ka data daalo.
   poster = thumbnail image, video = mp4 file (public folder me rakho) */
const STORIES: LearnerStory[] = [
  {
    name: "Student Name 1",
    role: "Placed at Company Name",
    poster: "/images/learners/learner-1.jpg",
    video: "/videos/learners/learner-1.mp4",
  },
  {
    name: "Student Name 2",
    role: "Placed at Company Name",
    poster: "/images/learners/learner-2.jpg",
    video: "/videos/learners/learner-2.mp4",
  },
  {
    name: "Student Name 3",
    role: "Placed at Company Name",
    poster: "/images/learners/learner-3.jpg",
    video: "/videos/learners/learner-3.mp4",
  },
  {
    name: "Student Name 4",
    role: "Placed at Company Name",
    poster: "/images/learners/learner-4.jpg",
    video: "/videos/learners/learner-4.mp4",
  },
  {
    name: "Student Name 5",
    role: "Placed at Company Name",
    poster: "/images/learners/learner-5.jpg",
    video: "/videos/learners/learner-5.mp4",
  },
];

type DragState = {
  x: number;
  startPos: number;
  lastX: number;
  lastT: number;
  v: number;
  moved: boolean;
  id: number;
};

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

type StoryCarouselProps = {
  items: LearnerStory[];
  cardWidth?: number;
  cardHeight?: number;
  radius?: number;
  tint?: string;
  depth?: number;
  spread?: number;
  perspective?: number;
  visibleCards?: number;
  falloff?: number;
  blur?: number;
  duration?: number;
  autoAdvance?: boolean;
  loop?: boolean;
};

function StoryCarousel({
  items,
  cardWidth = 240,
  cardHeight = 395,
  radius = 28,
  tint = "#1a1210",
  depth = 220,
  spread = 90,
  perspective = 1400,
  visibleCards = 4,
  falloff = 0.2,
  blur = 7,
  duration = 700,
  autoAdvance = true,
  loop = true,
}: StoryCarouselProps) {
  const count = items.length;

  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tintRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);

  const posRef = useRef(0);
  const focusRef = useRef(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const scaleRef = useRef(1);
  const reducedRef = useRef(false);
  const mutedRef = useRef(true);
  const dragRef = useRef<DragState | null>(null);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cfgRef = useRef({ count, depth, spread, visibleCards, falloff, blur, duration, loop, cardWidth, autoAdvance });

  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);

  cfgRef.current = { count, depth, spread, visibleCards, falloff, blur, duration, loop, cardWidth, autoAdvance };

  const layout = useCallback((pos: number) => {
    const cfg = cfgRef.current;
    const n = cfg.count;
    if (!n) return;
    const sc = scaleRef.current;

    for (let i = 0; i < n; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      let d = i - pos;
      if (cfg.loop && n > 1) {
        d = ((d % n) + n) % n;
        if (d > n / 2) d -= n;
      }

      const back = Math.max(0, d);
      const shown = Math.abs(d) <= cfg.visibleCards + 0.5;
      const tz = -cfg.depth * d;
      const tx = cfg.spread * d;

      let opacity = d < 0 ? Math.max(0, 1 + d) : 1;
      if (!shown) opacity = 0;

      const brightness = Math.max(0.15, 1 - back * cfg.falloff);
      const blurPx =
        cfg.blur > 0 ? Math.min(cfg.blur, (back / Math.max(1, cfg.visibleCards)) * cfg.blur) : 0;

      el.style.transform = `translate(-50%, -50%) scale(${sc}) translateX(${tx.toFixed(2)}px) translateZ(${tz.toFixed(2)}px)`;
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`;
      el.style.zIndex = String(Math.round(2000 - d * 20));
      el.style.pointerEvents = shown && opacity > 0.05 ? "auto" : "none";

      const ov = tintRefs.current[i];
      if (ov) ov.style.opacity = clamp(back * cfg.falloff * 1.25, 0, 0.86).toFixed(3);
    }
  }, []);

  const tweenTo = useCallback(
    (target: number, animate: boolean) => {
      tweenRef.current?.kill();
      const proxy = { p: posRef.current };
      const dur = animate && !reducedRef.current ? cfgRef.current.duration / 1000 : 0;
      tweenRef.current = gsap.to(proxy, {
        p: target,
        duration: dur,
        ease: "power3.out",
        onUpdate: () => {
          posRef.current = proxy.p;
          layout(proxy.p);
        },
        onComplete: () => {
          const n = cfgRef.current.count;
          if (n > 0) posRef.current = ((posRef.current % n) + n) % n;
          layout(posRef.current);
        },
      });
    },
    [layout]
  );

  const setFocus = useCallback(
    (rawIndex: number, animate = true) => {
      const { count: n, loop: lp } = cfgRef.current;
      if (!n) return;
      const idx = lp ? ((rawIndex % n) + n) % n : clamp(rawIndex, 0, n - 1);
      let delta = idx - posRef.current;
      if (lp && n > 1) {
        delta = ((delta % n) + n) % n;
        if (delta > n / 2) delta -= n;
      }
      tweenTo(posRef.current + delta, animate);
      if (idx !== focusRef.current) {
        focusRef.current = idx;
        setActive(idx);
      }
    },
    [tweenTo]
  );

  const navigateBy = useCallback((step: number) => setFocus(focusRef.current + step, true), [setFocus]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const toggleMute = (e: ReactMouseEvent) => {
    e.stopPropagation();
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  const handleEnded = () => {
    setPlaying(false);
    if (cfgRef.current.autoAdvance) navigateBy(1);
  };

  const handleTime = (e: SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (progressRef.current && v.duration) {
      progressRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
    }
  };

  /* Mount: reduced-motion check */
  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /* Section screen par hai ya nahi */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  /* Active video play/pause */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!inView) {
      v.pause();
      return;
    }
    v.muted = mutedRef.current;
    const p = v.play();
    if (p) {
      p.catch(() => {
        v.muted = true;
        mutedRef.current = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }
  }, [active, inView]);

  /* Resize par cards ka scale */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      const cfg = cfgRef.current;
      const needed = cfg.cardWidth + Math.abs(cfg.spread) * 2 + 120;
      scaleRef.current = clamp(w / needed, 0.4, 1);
      layout(posRef.current);
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, [layout]);

  /* Sirf horizontal wheel/trackpad swipe; vertical scroll page ko jaane do */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const cfg = cfgRef.current;
      if (cfg.count < 2) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      tweenRef.current?.kill();
      const delta = e.deltaMode === 1 ? e.deltaX * 24 : e.deltaX;
      posRef.current += clamp(delta / (cfg.cardWidth * 0.9), -0.6, 0.6);
      layout(posRef.current);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => setFocus(Math.round(posRef.current), true), 130);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, [layout, setFocus]);

  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (cfgRef.current.count < 2) return;
    tweenRef.current?.kill();
    dragRef.current = {
      x: e.clientX,
      startPos: posRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
      moved: false,
      id: e.pointerId,
    };
  }, []);

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag) return;
      const stepPx = Math.max(cfgRef.current.cardWidth * 0.55 * scaleRef.current, 40);
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) {
        drag.moved = true;
        rootRef.current?.setPointerCapture(drag.id);
      }
      if (!drag.moved) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lastT, 1);
      drag.v = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastT = now;
      posRef.current = drag.startPos - dx / stepPx;
      layout(posRef.current);
    },
    [layout]
  );

  const onPointerEnd = useCallback(() => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    if (!drag.moved) return;
    const stepPx = Math.max(cfgRef.current.cardWidth * 0.55 * scaleRef.current, 40);
    const projected = posRef.current - (drag.v * 180) / stepPx;
    setFocus(Math.round(projected), true);
  }, [setFocus]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      navigateBy(1);
    } else if (e.key === " " && e.target === e.currentTarget) {
      e.preventDefault();
      togglePlay();
    }
  };

  const onCardClick = (i: number) => {
    if (i === focusRef.current) togglePlay();
    else setFocus(i, true);
  };

  useEffect(() => {
    layout(posRef.current);
  }, [layout, depth, spread, visibleCards, falloff, blur, cardWidth, cardHeight, radius, count]);

  useEffect(
    () => () => {
      tweenRef.current?.kill();
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    },
    []
  );

  return (
    <div
      ref={rootRef}
      className={styles.root}
      style={{ "--dc-perspective": `${perspective}px` } as CSSProperties}
      role="group"
      aria-roledescription="carousel"
      aria-label="Learner video stories"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
    >
      <div className={styles.track}>
        {items.map((item, i) => {
          const isActive = active === i;
          return (
            <div
              key={item.name + i}
              className={styles.card}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{ width: cardWidth, height: cardHeight, borderRadius: radius }}
              aria-roledescription="slide"
              aria-label={`${item.name}, ${item.role}`}
              aria-hidden={!isActive}
              onClick={() => onCardClick(i)}
            >
              {isActive ? (
                <video
                  key={item.video}
                  ref={videoRef}
                  className={styles.media}
                  src={item.video}
                  poster={item.poster}
                  muted={muted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={handleEnded}
                  onTimeUpdate={handleTime}
                />
              ) : (
                <img className={styles.media} src={item.poster} alt="" loading="lazy" draggable={false} />
              )}

              <div className={styles.label}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.role}>{item.role}</span>
              </div>

              {isActive && !playing && (
                <span className={styles.playIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="26" height="26">
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  </svg>
                </span>
              )}

              {isActive && (
                <>
                  <button
                    type="button"
                    className={styles.soundBtn}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    onClick={toggleMute}
                  >
                    {muted ? (
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                        <path
                          d="M16 9l5 6M21 9l-5 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                        <path
                          d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </button>
                  <span className={styles.progress} aria-hidden="true">
                    <span className={styles.progressBar} ref={progressRef} />
                  </span>
                </>
              )}

              <span
                className={styles.tint}
                ref={(el) => {
                  tintRefs.current[i] = el;
                }}
                style={{ background: tint }}
              />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowPrev}`}
            aria-label="Previous story"
            onClick={() => navigateBy(-1)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M15 5l-7 7 7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            aria-label="Next story"
            onClick={() => navigateBy(1)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M9 5l7 7-7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className={styles.dots} role="tablist" aria-label="Stories">
            {items.map((item, i) => (
              <button
                key={item.name + i}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Go to ${item.name}`}
                className={`${styles.dot} ${active === i ? styles.dotActive : ""}`}
                onClick={() => setFocus(i, true)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function LearnerStories() {
  const [stories, setStories] = useState<LearnerStory[]>(STORIES);

  useEffect(() => {
    let active = true;
    void contentService.getLearnerStories(STORIES).then((loaded) => {
      if (active && loaded.length > 0) {
        setStories(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="learner-stories-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>Success stories</span>
          <h2 id="learner-stories-heading" className={styles.title}>
            Listen from our <span className={styles.accent}>learners</span>
          </h2>
          <p className={styles.subtitle}>
            Real stories from students who learned with us and got placed.
          </p>
        </div>

        <div className={styles.stage}>
          <StoryCarousel items={stories} />
        </div>
      </div>
    </section>
  );
}