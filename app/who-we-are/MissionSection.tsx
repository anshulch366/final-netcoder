import { Poppins } from "next/font/google";
import styles from "./MissionV2.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

export default function MissionSection() {
  return (
    <section
      className={`${poppins.className} ${styles.section}`}
      aria-labelledby="mission-heading"
    >
      <div className={styles.wrap}>
        <div className={styles.block}>
          <h2 id="mission-heading">Our Mission</h2>
        </div>
        <div className={styles.panel}>
          <p>
            Our mission is to empower students, professionals, and aspiring
            creators with practical digital skills, industry-focused learning,
            and real-world experience that prepares them for the future of
            technology and innovation.
          </p>
          <p>
            Through professional IT training, online mentorship, and creative
            digital solutions, Netcoder Technology aims to bridge the gap
            between classroom learning and the skills needed in the digital
            industry.
          </p>
        </div>
      </div>
    </section>
  );
}
