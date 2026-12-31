import { Poppins } from "next/font/google";
import styles from "./Vision.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

export default function Vision() {
  return (
    <section
      className={`${poppins.className} ${styles.section}`}
      aria-labelledby="vision-heading"
    >
      <div className={styles.wrap}>
        <div className={styles.block}>
          <h2 id="vision-heading">Our Vision</h2>
        </div>
        <div className={styles.panel}>
          <p>
            Our vision is to become a trusted place where students and
            professionals from Himachal Pradesh and across India turn their
            curiosity into practical digital skills and confident careers.
          </p>
          <p>
            We want Netcoder Technology to keep learning closely connected with
            industry, so that every learner is ready to create, innovate, and
            grow in a fast-changing technology world.
          </p>
        </div>
      </div>
    </section>
  );
}
