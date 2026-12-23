import { readFile } from "node:fs/promises";
import path from "node:path";
import TrainingFrame from "./TrainingFrame";
import { PLACEMENT_LOGOS } from "@/components/home/CompanyLogos";

export const metadata = {
  title: "Industrial Training & Internship in Dharamshala | Netcoder Technology",
  description: "Practical industrial training and internship programs for students, with live projects and mentor-led learning.",
};

export default async function IndustrialTrainingPage() {
  const html = await readFile(path.join(process.cwd(), "public", "industrial-training-legacy", "index.html"), "utf8");
  const logos = [
    ...PLACEMENT_LOGOS.slice(0, 5),
    { name: "RevCatalyst", src: "/site-assets/images/revcatylist_logo.webp" },
    ...PLACEMENT_LOGOS.slice(5),
  ];
  const placementSection = `<section class="it-placement" aria-labelledby="it-placement-title"><div class="it-placement-layout"><div class="it-placement-intro"><span>Beyond the classroom</span><p class="it-placement-overline">Student placements</p><h2 id="it-placement-title">Where our students <em>build their careers.</em></h2><p class="it-placement-copy">Our students have joined growing technology companies, digital agencies, and creative teams across different industries.</p></div><div class="it-placement-grid" aria-label="Companies where students have been placed">${logos.map((logo) => `<div class="it-placement-card"><img src="${logo.src}" alt="${logo.name}" loading="lazy"></div>`).join("")}</div></div></section>`;
  const placementStyles = `<style>.it-placement{padding:clamp(72px,8vw,112px) max(6%,calc((100% - 1400px)/2));background:#f7f7f7;color:#1a1c1d}.it-placement-layout{max-width:1400px;margin:auto;display:grid;grid-template-columns:minmax(260px,.78fr) minmax(0,1.55fr);gap:clamp(38px,6vw,96px);align-items:center}.it-placement-intro{max-width:420px}.it-placement-intro>span,.it-placement-overline{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}.it-placement-overline{margin:38px 0 16px;letter-spacing:.17em}.it-placement h2{margin:0;font-size:clamp(2.35rem,3.6vw,4rem);font-weight:700;line-height:1.1;letter-spacing:-.05em}.it-placement h2 em{color:#ff5532;font-style:normal}.it-placement-copy{margin:23px 0 0;color:#596169;font-size:.96rem;line-height:1.75}.it-placement-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.it-placement-card{display:grid;place-items:center;height:clamp(76px,7.2vw,100px);padding:11px;border:1px solid #e9ebed;border-radius:15px;background:#fff;box-shadow:0 6px 20px rgba(17,24,39,.035)}.it-placement-card img{display:block;max-width:100%;max-height:100%;object-fit:contain}@media(max-width:800px){.it-placement-layout{grid-template-columns:1fr}.it-placement-intro{max-width:100%}}@media(max-width:500px){.it-placement-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>`;
  const htmlWithPlacements = html
    .replace(/<section class="hiring-section">[\s\S]*?<\/section>/, placementSection)
    .replace(/<div class="site-footer-bottom">[\s\S]*?<\/footer>/, "</footer>");
  const resizeScript = `<script>(function(){function send(){parent.postMessage({type:'training-page-height',height:Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)},'*')}new ResizeObserver(send).observe(document.documentElement);addEventListener('load',send);setTimeout(send,300);setTimeout(send,1200)})()</script>`;
  const cardStyles = `<style>.nc-services-section .nc-services-grid>a.nc-service-card:first-child,.nc-services-section .nc-services-grid>a.nc-service-card:hover{background:#ff5532!important;color:#fff!important}.nc-services-section .nc-services-grid>a.nc-service-card:first-child h4,.nc-services-section .nc-services-grid>a.nc-service-card:first-child p,.nc-services-section .nc-services-grid>a.nc-service-card:first-child strong,.nc-services-section .nc-services-grid>a.nc-service-card:hover h4,.nc-services-section .nc-services-grid>a.nc-service-card:hover p,.nc-services-section .nc-services-grid>a.nc-service-card:hover strong{color:#fff!important}</style>`;
  const placementMatch = `<style>.it-placement{padding:clamp(72px,8vw,112px) 24px}.it-placement-layout{max-width:1100px}.it-placement-card img{display:block;width:100%;max-width:145px;max-height:55px;height:auto;object-fit:contain}</style>`;
  const srcDoc = htmlWithPlacements.replace("<head>", '<head><base href="/industrial-training-legacy/">').replace("styles.css", "styles.css?v=4").replace("script.js", "script.js?v=4").replace("</head>", `${cardStyles}${placementStyles}${placementMatch}</head>`).replace("</body>", `${resizeScript}</body>`);

  return <TrainingFrame srcDoc={srcDoc} />;
}
