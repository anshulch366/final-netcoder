import styles from "@/app/home.module.css";
import Image from "next/image";

export default function FounderSection() {
  return (
    <section id="founder" className={styles.sectionLight} aria-labelledby="founder-heading" data-scroll-reveal>
      <div className={styles.container}>
        <div className={styles.founderCard}>
          <div className={styles.founderImageWrap}>
            <Image
              src="/images/academy/founder-nitin.webp"
              alt="Nitin Kapoor, Founder of Netcoder Technology"
              fill
              sizes="(max-width: 960px) 100vw, 320px"
            />
          </div>
          <div className={styles.founderContent}>
            <span className={styles.monoEyebrow}>Founder&apos;s Message</span>
            <h2 id="founder-heading" className={styles.founderTitle}>
              Bridging Talent Across Bharat with Practical Tech Craft
            </h2>
            <blockquote className={styles.founderQuote}>
              &ldquo;When we founded Netcoder Technology in Dharamshala in 2016, our mission was clear: bridge the
              gap between academic classrooms and real industry engineering. Every student &mdash; regardless of
              city &mdash; deserves hands-on mentorship, live project feedback, and a clear path to a global tech
              career.&rdquo;
            </blockquote>
            <div className={styles.founderMeta}>
              <div>
                <strong>Nitin Kapoor</strong>
                <span>Founder &amp; Director, Netcoder Technology</span>
              </div>
              <a
                className={styles.monoBadge}
                href="https://www.linkedin.com/in/nitin-kapoor-112357166/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nitin Kapoor on LinkedIn (opens in a new tab)"
              >
                Nitin Kapoor on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
