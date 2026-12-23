"use client";

import { useEffect, useRef, useState } from "react";

export default function TrainingFrame({ srcDoc }: { srcDoc: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [formHtml, setFormHtml] = useState("");
  const [open, setOpen] = useState(false);

  function updateRoadmap() {
    const iframe = frame.current;
    const doc = iframe?.contentDocument;
    if (!iframe || !doc) return;
    const steps = Array.from(doc.querySelectorAll<HTMLElement>(".timeline-item"));
    const progress = doc.querySelector<HTMLElement>(".timeline-progress");
    if (!steps.length || !progress) return;
    const frameTop = iframe.getBoundingClientRect().top;
    const readingLine = window.innerHeight * 0.62;
    let activeIndex = -1;
    steps.forEach((step, index) => {
      if (frameTop + step.getBoundingClientRect().top <= readingLine) activeIndex = index;
    });
    steps.forEach((step, index) => {
      step.classList.toggle("is-reached", index <= activeIndex);
      step.classList.toggle("is-active", index === activeIndex);
      const marker = step.querySelector(".circle");
      if (index === activeIndex) marker?.setAttribute("aria-current", "step");
      else marker?.removeAttribute("aria-current");
    });
    progress.style.setProperty("--roadmap-progress", activeIndex < 1 ? "0%" : `${(activeIndex / (steps.length - 1)) * 100}%`);
  }

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.data?.type !== "training-page-height") return;
      frame.current.style.height = `${Math.max(900, Number(event.data.height) || 900)}px`;
      updateRoadmap();
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("scroll", updateRoadmap, { passive: true });
    window.addEventListener("resize", updateRoadmap);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("scroll", updateRoadmap);
      window.removeEventListener("resize", updateRoadmap);
    };
  }, []);

  function onFrameLoad() {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    requestAnimationFrame(updateRoadmap);
    setFormHtml(doc.getElementById("registration")?.outerHTML ?? "");
    doc.querySelectorAll("#heroJourneyButton, #learningJourneyButton").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        setOpen(true);
      });
    });
  }

  const formDoc = `<!doctype html><html><head><base href="/industrial-training-legacy/"><link rel="stylesheet" href="styles.css?v=4"><style>html,body{margin:0;overflow:hidden;background:#fff}.hero-lead-panel{width:100%!important;margin:0!important;box-shadow:none!important;border:0!important;border-radius:18px!important;padding:36px 24px 20px!important}</style></head><body>${formHtml}<script>window.setRegMode=function(mode){document.getElementById('regModeInput').value=mode;document.querySelectorAll('.reg-mode-card').forEach(function(b){var active=b.id.toLowerCase().includes(mode);b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))})};document.getElementById('pageRegistrationForm')?.addEventListener('submit',function(e){e.preventDefault();if(!this.reportValidity())return;var data=new FormData(this);var message='Hello Netcoder, I would like to enquire about industrial training.\\n'+Array.from(data.entries()).map(function(x){return x[0]+': '+x[1]}).join('\\n');window.open('https://wa.me/917590832055?text='+encodeURIComponent(message),'_blank','noopener')});</script></body></html>`;

  return <>
    <iframe ref={frame} onLoad={onFrameLoad} title="Industrial Training and Internship" srcDoc={srcDoc} style={{ display: "block", width: "100%", minHeight: "100vh", height: "100vh", border: 0 }} />
    {open && <div role="presentation" onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 1000, display: "grid", placeItems: "center", padding: 16, background: "rgba(15,23,42,.52)", backdropFilter: "blur(8px)" }}>
      <div role="dialog" aria-modal="true" aria-label="Pre-register for industrial training" onClick={(event) => event.stopPropagation()} style={{ position: "relative", width: "min(640px, 100%)", height: "min(740px, calc(100dvh - 32px))", overflow: "hidden", borderRadius: 20, background: "#fff", boxShadow: "0 24px 90px rgba(15,23,42,.25)" }}>
        <button type="button" aria-label="Close registration form" onClick={() => setOpen(false)} style={{ position: "absolute", zIndex: 1, right: 12, top: 10, width: 32, height: 32, border: 0, borderRadius: "50%", cursor: "pointer" }}>×</button>
        <iframe title="Pre-register for training" srcDoc={formDoc} style={{ width: "100%", height: "100%", border: 0 }} />
      </div>
    </div>}
  </>;
}
