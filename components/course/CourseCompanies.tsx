import { INDUSTRY_LOGOS, PLACEMENT_LOGOS } from "@/components/home/CompanyLogos";
import styles from "./course-companies.module.css";

const placementLogos = [
  ...PLACEMENT_LOGOS.slice(0, 5),
  { name: "RevCatalyst", src: "/site-assets/images/revcatylist_logo.webp" },
  ...PLACEMENT_LOGOS.slice(5),
];

export default function CourseCompanies() {
  return (
    <section className={styles.section} aria-labelledby="course-companies-heading">
      <div className={styles.inner}>
        <div className={styles.placementLayout}>
          <div className={styles.placementIntro}>
            <span className={styles.kicker}>Beyond the classroom</span>
            <p className={styles.overline}>Student placements</p>
            <h2 id="course-companies-heading" className={styles.sectionHeading}>
              Where our students <em>build their careers.</em>
            </h2>
            <p className={styles.introText}>
              Our students have joined growing technology companies, digital agencies, and creative teams across different industries.
            </p>
          </div>

          <div className={styles.placementGrid} aria-label="Companies where students have been placed">
            {placementLogos.map((logo) => (
              <div className={styles.placementCard} key={logo.name}>
                <img src={logo.src} alt={logo.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.industryPanel}>
          <div className={styles.industryIntro}>
            <p className={styles.industryOverline}>Industry demand <span>02 / 02</span></p>
            <h2 className={styles.industryHeading}>Skills that open doors <em>across industries.</em></h2>
            <p>Leading organizations across technology, commerce, and digital services look for people with practical creative and technical skills.</p>
          </div>
          <div className={styles.industryViewport} aria-label="Examples of companies seeking skilled professionals">
            <div className={styles.industryTrack}>
              {[...INDUSTRY_LOGOS, ...INDUSTRY_LOGOS].map((logo, index) => (
                <div className={styles.industryCard} key={`${logo.name}-${index}`} aria-hidden={index >= INDUSTRY_LOGOS.length}>
                  <img src={logo.src} alt={index < INDUSTRY_LOGOS.length ? logo.name : ""} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
