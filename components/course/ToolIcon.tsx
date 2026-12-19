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
  if (icon === "figma") return <svg width="40" height="40" viewBox="0 0 38 57" aria-hidden="true"><path fill="#f24e1e" d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19z"/><path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z"/><path fill="#a259ff" d="M9.5 19a9.5 9.5 0 0 0 0 19H19V19z"/><circle fill="#1abcfe" cx="28.5" cy="28.5" r="9.5"/><path fill="#0acf83" d="M9.5 38H19v9.5A9.5 9.5 0 1 1 9.5 38"/></svg>;
  const graphicAdobe: Record<string, string> = { "Adobe Photoshop": "photoshop", "Adobe Illustrator": "illustrator", "Adobe InDesign": "indesign", "After Effects": "aftereffects", "Premiere Pro": "premierepro" };
  if (graphicAdobe[name] && !failed) return <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${graphicAdobe[name]}/${graphicAdobe[name]}-original.svg`} width="40" height="40" alt="" loading="lazy" onError={() => setFailed(true)} />;
  const adobe = adobeMarks[name];
  if (adobe) return <span className={`${styles.appMark} ${adobe.className}`} aria-hidden="true">{adobe.label}</span>;
  if (failed) return <span className={styles.fallbackMark} aria-hidden="true">{name.slice(0, 2)}</span>;
  return <img src={`https://cdn.simpleicons.org/${icon}`} width="40" height="40" alt="" loading="lazy" onError={() => setFailed(true)} />;
}
