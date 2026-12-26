import { allCareers } from "../../constants/career";
import styles from "./style.module.css";

const Badges = ({ as: Heading = "h2" }) => (
  <section className={styles.section} id="career">
    <div className={styles.intro}>
      <Heading className={styles.heading}>I kept all the badges.</Heading>
      <p className={styles.lead}>Places I’ve worked, newest first. The one on the left is the one I’m wearing now.</p>
    </div>

    <ul className={styles.rail} tabIndex={0} aria-label="Work experience, scrollable">
      {allCareers.map((job) => (
        <li key={job.title} className={styles.hanger}>
          <span className={styles.strap} aria-hidden="true" />
          <article className={[styles.badge, job.current && styles.current].filter(Boolean).join(" ")}>
            <span className={styles.slot} aria-hidden="true" />
            <div className={[styles.logo, job.darkLogo && styles.dark].filter(Boolean).join(" ")}>
              <img src={job.logo} alt="" loading="lazy" />
            </div>
            <h3 className={styles.title}>{job.title}</h3>
            <p className={styles.role}>{job.role}</p>
            <p className={styles.description}>{job.description}</p>
            <time className={styles.date}>{job.date}</time>
          </article>
        </li>
      ))}
    </ul>
  </section>
);

export default Badges;
