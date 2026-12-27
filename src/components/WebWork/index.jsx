import { Link } from "react-router-dom";
import { selectedWorks } from "../../constants/work";
import { useLang } from "../../context/lang";
import LoadingImage from "../LoadingImage";
import Reveal from "../Reveal";
import styles from "./style.module.css";

const works = selectedWorks.filter((w) => w.type !== "mobile" && w.webLink).slice(0, 6);

const WebWork = () => {
  const { t, describe } = useLang();

  return (
    <section className={styles.section} id="web">
      <Reveal>
        <h2 className={styles.heading}>{t("The rest lives in a browser.", "Gerisi tarayıcıda yaşıyor.")}</h2>
        <p className={styles.lead}>
          {t(
            "Websites, dashboards and a few things that talk to a blockchain.",
            "Siteler, paneller ve blokzincirle konuşan birkaç şey.",
          )}
        </p>
        <Link to="/work" className={styles.all}>
          {t("See all work", "Bütün işleri gör")}
        </Link>
      </Reveal>
      <ul className={styles.list}>
        {works.map((work, i) => (
          <Reveal as="li" key={work.title} delay={i * 70}>
            <Link to={work.generalLink} className={styles.row}>
              <LoadingImage src={work.image} />
              <span>
                <strong>{work.title}</strong>
                <span className={styles.description}>{describe(work)}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};

export default WebWork;
