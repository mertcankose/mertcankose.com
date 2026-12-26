import { Link } from "react-router-dom";
import { selectedWorks } from "../../constants/work";
import styles from "./style.module.css";

const works = selectedWorks.filter((w) => w.type !== "mobile" && w.webLink).slice(0, 6);

const WebWork = () => (
  <section className={styles.section} id="web">
    <div>
      <h2 className={styles.heading}>The rest lives in a browser.</h2>
      <p className={styles.lead}>Websites, dashboards and a few things that talk to a blockchain.</p>
      <Link to="/work" className={styles.all}>See all work</Link>
    </div>
    <ul className={styles.list}>
      {works.map((work) => (
        <li key={work.title}>
          <Link to={work.generalLink} className={styles.row}>
            <img src={work.image} alt="" loading="lazy" />
            <span>
              <strong>{work.title}</strong>
              <span className={styles.description}>{work.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default WebWork;
