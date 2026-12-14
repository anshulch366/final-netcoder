import styles from "./why-netcoder.module.css";

const strengths = [
  { number: "01", title: "Skills employers use", description: "Learn current tools and job focused skills through structured, hands on courses." },
  { number: "02", title: "Projects that build confidence", description: "Practice what you learn by building projects you can explain and share." },
  { number: "03", title: "Mentors who guide you", description: "Get practical feedback and support as you grow from beginner to confident candidate." },
];

const companies = [
  { name: "Amazon", image: "/site-assets/images/amazon-logo-amazon-icon.webp" },
  { name: "Google", image: "/site-assets/images/google_PNG1.webp" },
  { name: "Swiggy", image: "/site-assets/images/swiggy.webp" },
  { name: "Zomato", image: "/site-assets/images/Zomato-logo.webp" },
];

export default function WhyNetcoderSection() {
  return (
    <section className={styles.section} aria-labelledby="why-netcoder-title" data-scroll-reveal>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Learn. Build. Get career ready.</p>
          <h2 id="why-netcoder-title">Why to join <span>Netcoder Technology?</span></h2>
          <p className={styles.description}>Start with expert guidance, then put your learning into practice. At Netcoder Technology, you build in-demand skills through hands-on projects, get personal feedback from experienced mentors, and learn to present your work with confidence. Our training helps you prepare for the next step in your career.</p>
        </div>
        <ul className={styles.strengths}>
          {strengths.map(({ number, title, description }) => (
            <li key={number}>
              <span className={styles.number}>{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.companies}>
        <p>Build skills for opportunities across the industry</p>
        <div className={styles.marquee} aria-label="Amazon, Google, Swiggy and Zomato">
          <div className={styles.track} aria-hidden="true">
            {[0, 1].map((copy) => (
              <ul className={styles.logoSet} key={copy}>
                {companies.map(({ name, image }) => (
                  <li key={name}><img src={image} alt="" loading="lazy" /></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
