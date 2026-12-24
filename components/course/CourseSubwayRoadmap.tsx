"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Pause,
  Play,
  Rocket,
  Terminal,
} from "lucide-react";
import { getRoadmapForSlug } from "./course-roadmap-data";
import styles from "./course-subway-roadmap.module.css";

const STATION_COORDS = [
  { x: 80, y: 70 },
  { x: 240, y: 70 },
  { x: 400, y: 140 },
  { x: 560, y: 70 },
  { x: 720, y: 140 },
  { x: 880, y: 70 },
  { x: 1040, y: 140 },
];

const TRACK_PATH =
  "M 80 70 L 240 70 C 280 70, 290 140, 330 140 L 400 140 C 440 140, 450 70, 490 70 L 560 70 C 600 70, 610 140, 650 140 L 720 140 C 760 140, 770 70, 810 70 L 880 70 C 920 70, 930 140, 970 140 L 1040 140";

const PARTNERS = [
  "App Mechanic",
  "Cubix Technology",
  "Development Logics",
  "Richest Soft",
  "Swiftedge Solutions",
];

export default function CourseSubwayRoadmap({ slug }: { slug: string }) {
  const roadmap = getRoadmapForSlug(slug);
  const progressRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(1200);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTrack, setActiveTrack] = useState<"all" | "foundations" | "core" | "advanced" | "career">("all");
  const [completed, setCompleted] = useState<Set<number>>(() => new Set());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (progressRef.current) {
      setPathLength(progressRef.current.getTotalLength());
    }
  }, [slug]);

  useEffect(() => {
    if (!playing || !roadmap) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        setCompleted((cur) => {
          const next = new Set(cur);
          next.add(prev);
          return next;
        });
        if (prev >= roadmap.phases.length - 1) {
          setPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [playing, roadmap]);

  if (!roadmap) return null;

  const phases = roadmap.phases;
  const phase = phases[activeIndex] ?? phases[0];
  const coord = STATION_COORDS[activeIndex] ?? STATION_COORDS[0];
  const fraction = phases.length > 1 ? activeIndex / (phases.length - 1) : 1;
  const isCompleted = completed.has(activeIndex);

  const selectPhase = (idx: number) => {
    setPlaying(false);
    setActiveIndex((idx + phases.length) % phases.length);
  };

  const toggleComplete = () => {
    setCompleted((cur) => {
      const next = new Set(cur);
      if (next.has(activeIndex)) next.delete(activeIndex);
      else next.add(activeIndex);
      return next;
    });
  };

  return (
    <section className={styles.section} aria-labelledby="course-roadmap-heading">
      <div className={styles.inner}>
        {/* Hero & Metrics Strip */}
        <div className={styles.heroRow}>
          <div className={styles.heroCopy}>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>{roadmap.badge}</span>
              <span className={styles.modeLabel}>{roadmap.modeLabel}</span>
            </div>
            <h2 id="course-roadmap-heading" className={styles.heading}>
              {roadmap.heading}
            </h2>
            <p className={styles.description}>{roadmap.description}</p>
          </div>

          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Duration</span>
              <span className={`${styles.metricValue} ${styles.metricAccent}`}>
                {roadmap.metrics.duration}
              </span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Curriculum</span>
              <span className={styles.metricValue}>{roadmap.metrics.lessons}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Hands-On</span>
              <span className={styles.metricValue}>{roadmap.metrics.projects}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Avg. Salary</span>
              <span className={`${styles.metricValue} ${styles.metricAccent}`}>
                {roadmap.metrics.salary}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className={styles.controlsBar}>
          <div className={styles.chips} role="group" aria-label="Filter roadmap by track">
            {roadmap.filters.map((filter) => {
              const selected = activeTrack === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={selected}
                  className={selected ? `${styles.chip} ${styles.chipActive}` : styles.chip}
                  onClick={() => {
                    setPlaying(false);
                    setActiveTrack(filter.id);
                    if (filter.id !== "all") {
                      const matchIdx = phases.findIndex((p) => p.track === filter.id);
                      if (matchIdx !== -1) setActiveIndex(matchIdx);
                    }
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className={styles.playback}>
            <span className={styles.counter}>
              Phase {phase.id} of {phases.length}
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Previous phase"
              onClick={() => selectPhase(activeIndex - 1)}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Next phase"
              onClick={() => selectPhase(activeIndex + 1)}
            >
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className={styles.playBtn}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              <span>{playing ? "Pause Journey" : "Play Journey"}</span>
            </button>
          </div>
        </div>

        {/* Animated Subway-Map Canvas */}
        <div className={styles.canvasCard}>
          <div className={styles.canvasInner}>
            <div className={styles.legendRow}>
              <div className={styles.legendItems}>
                <span className={styles.legendItem}>
                  <span className={styles.legendLine} /> MAIN CURRICULUM SPINE
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.legendDotOrange} /> ACTIVE STATION
                </span>
                <span className={styles.legendItem}>
                  <span className={styles.legendDotGreen} /> COMPLETED
                </span>
              </div>
              <span>CLICK ANY STATION TO INSPECT SYLLABUS</span>
            </div>

            <svg viewBox="0 0 1120 210" className={styles.subwaySvg} aria-hidden="true">
              <path
                d={TRACK_PATH}
                fill="none"
                stroke="#e2e6ee"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={progressRef}
                d={TRACK_PATH}
                fill="none"
                stroke="#0f172a"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLength}
                strokeDashoffset={pathLength * (1 - fraction)}
                className={styles.trackProgress}
              />

              <path
                d="M 720 140 C 750 140, 760 185, 800 185 L 960 185"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <text
                x="805"
                y="177"
                fill="#64748b"
                fontSize="10"
                fontWeight="600"
              >
                PORTFOLIO &amp; INTERVIEW PREP SPUR
              </text>

              <circle
                cx={coord.x}
                cy={coord.y}
                r="18"
                fill="#ff5532"
                className={styles.stationPulse}
              />

              {STATION_COORDS.map((pt, idx) => {
                const isAct = idx === activeIndex;
                const isDone = completed.has(idx) || idx < activeIndex;
                return (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r={isAct ? 12 : 10}
                    fill={isAct ? "#ff5532" : isDone ? "#0f172a" : "#ffffff"}
                    stroke={isAct || isDone ? "#ffffff" : "#0f172a"}
                    strokeWidth="3"
                    className={styles.stationDot}
                    onClick={() => selectPhase(idx)}
                  />
                );
              })}
            </svg>

            <div className={styles.stationGrid}>
              {phases.map((item, idx) => {
                const isAct = idx === activeIndex;
                const isDone = completed.has(idx);
                const matches = activeTrack === "all" || item.track === activeTrack;
                const cls = [
                  styles.stationCard,
                  isAct ? styles.stationActive : isDone ? styles.stationDone : "",
                  !matches ? styles.stationDim : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isAct}
                    className={cls}
                    onClick={() => selectPhase(idx)}
                  >
                    <div className={styles.stationTop}>
                      <span className={styles.stationWeeks}>{item.weeks}</span>
                      {isDone ? (
                        <CheckCircle2 size={14} color="#15803d" aria-hidden="true" />
                      ) : isAct ? (
                        <span className={styles.stationDotMini} />
                      ) : (
                        <span className={styles.stationNum}>0{item.id}</span>
                      )}
                    </div>
                    <span className={styles.stationTitle}>{item.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Synchronized Syllabus & Project Inspector Dock */}
        <div className={styles.dock} aria-live="polite">
          <div key={phase.id} className={styles.dockGrid}>
            <div className={styles.dockLeft}>
              <div className={styles.dockMeta}>
                <span className={styles.phaseCircle}>{phase.id}</span>
                <span className={styles.dockWeeks}>{phase.weeks}</span>
                <span className={styles.dockTrack}>{phase.trackLabel}</span>
              </div>

              <h3 className={styles.dockTitle}>{phase.title}</h3>
              <p className={styles.dockSummary}>{phase.summary}</p>

              <div className={styles.phaseVisualWrap}>
                <img
                  key={phase.image}
                  src={phase.image}
                  alt={phase.title}
                  className={styles.phaseVisualImg}
                  loading="lazy"
                />
                <span className={styles.phaseVisualBadge}>
                  Phase 0{phase.id} • {phase.trackLabel}
                </span>
              </div>

              <div className={styles.topicsBlock}>
                <span className={styles.subLabel}>CORE TOPICS COVERED</span>
                <ul className={styles.topicsList}>
                  {phase.topics.map((topic) => (
                    <li key={topic} className={styles.topicItem}>
                      <Check size={16} color="#ff5532" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.dockRight}>
              <div>
                <span className={styles.subLabel}>TOOLS &amp; TECHNOLOGIES</span>
                <div className={styles.toolsWrap}>
                  {phase.tools.map((tool) => (
                    <span key={tool} className={styles.toolChip}>
                      <Terminal size={13} color="#ff5532" aria-hidden="true" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.projectCard}>
                <div className={styles.projectTop}>
                  <span className={styles.projectLabel}>LIVE PROJECT DELIVERABLE</span>
                  <Rocket size={16} color="#ff5532" aria-hidden="true" />
                </div>
                <h4 className={styles.projectTitle}>{phase.projectTitle}</h4>
                <p className={styles.projectDesc}>{phase.projectDesc}</p>
              </div>

              <div className={styles.dockActions}>
                <button type="button" className={styles.completeBtn} onClick={toggleComplete}>
                  <CheckCircle2 size={15} color="#15803d" aria-hidden="true" />
                  <span>{isCompleted ? "Completed" : "Mark Phase Complete"}</span>
                </button>
                <button
                  type="button"
                  className={styles.nextBtn}
                  onClick={() => selectPhase(activeIndex + 1)}
                >
                  <span>
                    {activeIndex === phases.length - 1
                      ? "Restart Phase 1"
                      : `Next: Phase ${activeIndex + 2}`}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Placed Partners & Book Demo Bar */}
        <div className={styles.placementsBar}>
          <div>
            <span className={styles.subLabel}>WHERE NETCODER GRADUATES ARE PLACED</span>
            <div className={styles.partnersList}>
              {PARTNERS.map((partner, idx) => (
                <span key={partner}>
                  {partner}
                  {idx < PARTNERS.length - 1 && (
                    <span className={styles.partnerSep} aria-hidden="true">
                      {" "}
                      •{" "}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <Link href={`/contact?course=${slug}`} className={styles.demoLink}>
            Book Demo Class <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
