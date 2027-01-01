"use client";

import { useState } from "react";
import styles from "@/app/foundation-graphic/page.module.css";

const adobeMarks: Record<string, { label: string; className: string }> = {
  Photoshop: { label: "Ps", className: styles.photoshopMark },
  "Adobe Photoshop": { label: "Ps", className: styles.photoshopMark },
  Illustrator: { label: "Ai", className: styles.illustratorMark },
  "Adobe Illustrator": { label: "Ai", className: styles.illustratorMark },
  "Adobe InDesign": { label: "Id", className: styles.indesignMark },
  "Premiere Pro": { label: "Pr", className: styles.premiereMark },
  "After Effects": { label: "Ae", className: styles.effectsMark },
};

const animationMarks: Record<string, { label: string; background: string; color: string }> = {
  Blender: { label: "B", background: "#e9f4ff", color: "#e87500" },
  ZBrush: { label: "Z", background: "#292929", color: "#ff8050" },
  "Substance Painter": { label: "SP", background: "#211d3d", color: "#ff5264" },
};

export default function ToolIcon({ name, icon }: { name: string; icon: string }) {
  const [failed, setFailed] = useState(false);
  if (icon === "print") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M13 5h22v12H13z" fill="#fff" stroke="#59616a" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M17 9h14M17 12h11" stroke="#c0c6cc" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M9 15h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V19a4 4 0 0 1 4-4Z" fill="#30343a" stroke="#17191c" strokeWidth="1.5"/>
    <path d="M5 23h38v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V23Z" fill="#1c1f23"/>
    <path d="M11 29h26v5H11z" fill="#090a0b"/>
    <path d="M14 31h20v12H14z" fill="#fff" stroke="#59616a" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M18 35h12M18 38h12" stroke="#aeb7be" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="37" cy="19" r="1.5" fill="#ff5532"/>
    <path d="M9 19h6" stroke="#89939c" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
  if (icon === "typography") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M10 35h28" stroke="#ff7a5f" strokeWidth="1.2"/>
    <text x="10" y="32" fill="#292d32" fontFamily="Georgia, serif" fontSize="25" fontWeight="bold">Aa</text>
  </svg>;
  if (icon === "branding") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="8" y="13" width="35" height="25" rx="2" fill="#fff" stroke="#aeb7be" strokeWidth="1.5"/>
    <circle cx="19" cy="25.5" r="6" fill="#ff5532"/>
    <path d="m16 27 3-5 3 5h-6Z" fill="#fff"/>
    <path d="M28 22h10M28 26h8M28 30h6" stroke="#7b838a" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
  if (icon === "canva") return <span className={styles.canvaLogo} aria-hidden="true">Canva</span>;
  if (icon === "audition") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#00005b"/><text x="24" y="31" textAnchor="middle" fill="#9999ff" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="700">Au</text></svg>;
  if (icon === "mediaencoder") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#00005b"/><text x="24" y="31" textAnchor="middle" fill="#9999ff" fontFamily="Arial, sans-serif" fontSize="21" fontWeight="700">Me</text></svg>;
  if (icon === "lottie") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="10" fill="#00ddb3"/><path d="M12 31c5 0 7-14 12-14s7 14 12 14" stroke="#fff" strokeWidth="4.5" strokeLinecap="round"/></svg>;
  if (icon === "blender" && !failed) return <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg" width="40" height="40" alt="" loading="lazy" onError={() => setFailed(true)} />;
  const animationMark = animationMarks[name];
  if (animationMark) return <span className={styles.appMark} style={{ background: animationMark.background, color: animationMark.color }} aria-hidden="true">{animationMark.label}</span>;
  if (icon === "figma") return <svg width="40" height="40" viewBox="0 0 38 57" aria-hidden="true"><path fill="#f24e1e" d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19z"/><path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z"/><path fill="#a259ff" d="M9.5 19a9.5 9.5 0 0 0 0 19H19V19z"/><circle fill="#1abcfe" cx="28.5" cy="28.5" r="9.5"/><path fill="#0acf83" d="M9.5 38H19v9.5A9.5 9.5 0 1 1 9.5 38"/></svg>;
  if (icon === "nextjs") return <img src="/images/subjects/nextjs.webp" width="40" height="40" alt="" loading="lazy" />;
  if (icon === "sketch") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fdb300" d="M11.6 8.2 24 6.8l12.4 1.4 8.6 10.6L24 41.2 3 18.8z"/><path fill="#ea6c00" d="M11.6 18.8 24 41.2 3 18.8zm24.8 0L24 41.2 45 18.8z"/><path fill="#fdad00" d="M11.6 18.8h24.8L24 41.2z"/><path fill="#fdd231" d="M24 6.8 11.6 8.2l-.4 10.6zm0 0 12.4 1.4.4 10.6z"/><path fill="#feeeb7" d="M24 6.8 11.6 18.8h24.8z"/></svg>;
  if (icon === "penpot") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M14 14h20v20H14z" stroke="#1f2328" strokeWidth="2.5" strokeLinejoin="round"/><path d="M19 10v28M29 10v28" stroke="#1f2328" strokeWidth="2.5" strokeLinecap="round"/><path d="M14 24h20" stroke="#7efff5" strokeWidth="3.5" strokeLinecap="round"/><circle cx="19" cy="14" r="3" fill="#ff5532"/><circle cx="29" cy="34" r="3" fill="#31efb8"/></svg>;
  if (icon === "balsamiq") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="8" fill="#cc0000"/><path d="M16 14v20c4.5 2.2 12 2.4 15.5-2.2 3-3.9 1.6-10.2-3.4-11.8-3.5-1.1-7.8-.2-10.1 2" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="25" cy="27.5" r="2.2" fill="#fff"/></svg>;
  if (icon === "dribbble") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#ea4c89"/><circle cx="24" cy="24" r="19" stroke="#c32361" strokeWidth="2"/><path d="M16.5 6.8c5.6 7.4 9.6 15.6 12.2 24.4M7.2 19.8c10.5.2 20.5-1.6 29.5-5.9M12.5 38.8c4.4-8.2 11.4-12.5 20.5-12.8 3.2-.1 6.4.4 9.5 1.4" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>;
  if (icon === "xd") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#470137"/><text x="24" y="31" textAnchor="middle" fill="#ff61f6" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="700">Xd</text></svg>;
  if (icon === "invision") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#ff3366"/><text x="24" y="32" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="24" fontStyle="italic" fontWeight="700">in</text></svg>;
  if (icon === "miro") return <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#ffd02f"/><path d="M33.2 11h-4.6l4.4 7.7-8.7-7.7h-4.6l4.7 8.4L15.8 11h-4.6l4.9 9.5L11.5 37h4.6l4.9-14.4-1 14.4h4.6l5.2-15.6L28.7 37h4.6l5.2-18.3L33.2 11Z" fill="#050038"/></svg>;
  if (icon === "maze") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#1d4ed8"/><path d="M12 31V17l6 8 6-8v14M28 19h8M28 24h6M28 29h8" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  if (icon === "maya") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#06969b"/><path d="M11 35V14l6.5 11.5L24 14l6.5 11.5L37 14v21h-5.5V23.5L24 34l-7.5-10.5V35H11Z" fill="#fff"/></svg>;
  if (icon === "cinema4d") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#011a6a"/><circle cx="24" cy="24" r="14" stroke="#fff" strokeWidth="4"/><path d="M29 14a11 11 0 1 0 5 18" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round"/></svg>;
  if (icon === "zbrush") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#2b2b2b"/><path d="M14 15h20l-14 18h14" stroke="#ff6b35" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  if (icon === "animation2d") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#fff1ec"/><path d="M14 34 30 18l4 4-16 16H14v-4Z" stroke="#ff5532" strokeWidth="2.8" strokeLinejoin="round"/><path d="M26 14l4 4M12 20c3-4 8-5 12-2" stroke="#ff5532" strokeWidth="2.6" strokeLinecap="round"/></svg>;
  if (icon === "substance") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#1e1b4b"/><path d="M24 9 37 16.5v15L24 39l-13-7.5v-15L24 9Z" stroke="#e22e36" strokeWidth="3" strokeLinejoin="round"/><path d="M11 21l26 6M11 27l26-6" stroke="#ff5532" strokeWidth="2.8" strokeLinecap="round"/></svg>;
  if (icon === "storyboarding") return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect width="48" height="48" rx="9" fill="#fff1ec"/><rect x="10" y="13" width="20" height="22" rx="3" stroke="#ff5532" strokeWidth="2.8"/><path d="m30 20 8-5v18l-8-5" stroke="#ff5532" strokeWidth="2.8" strokeLinejoin="round"/></svg>;
  const graphicAdobe: Record<string, string> = { "Adobe Illustrator": "illustrator", "Adobe InDesign": "indesign" };
  if (graphicAdobe[name] && !failed) return <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${graphicAdobe[name]}/${graphicAdobe[name]}-original.svg`} width="40" height="40" alt="" loading="lazy" onError={() => setFailed(true)} />;
  const adobe = adobeMarks[name];
  if (adobe) return <span className={`${styles.appMark} ${adobe.className}`} aria-hidden="true">{adobe.label}</span>;
  if (failed) return <span className={styles.fallbackMark} aria-hidden="true">{name.slice(0, 2)}</span>;
  return <img src={`https://cdn.simpleicons.org/${icon}`} width="40" height="40" alt="" loading="lazy" onError={() => setFailed(true)} />;
}
