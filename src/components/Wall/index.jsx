import { Link } from "react-router-dom";
import { allWorks } from "../../constants/work";
import { covers } from "../../constants/covers";
import { useLang } from "../../context/lang";
import LoadingImage from "../LoadingImage";
import styles from "./style.module.css";

const pick = (names) => names.map((name) => ({ ...allWorks.find((w) => w.name === name), cover: covers[name] }));

const rows = [
  pick(["wove", "flowai", "geno", "dome", "hairy", "storify", "sips", "navvigo-mobile", "omapp", "playland"]),
  pick(["weather", "vulnhero", "cakirlojistik", "filminn", "tonutils", "useco", "develad"]),
];

const Row = ({ items, hidden }) => (
  <ul className={styles.set} aria-hidden={hidden}>
    {items.map((work) => (
      <li key={work.name}>
        <Link
          to={work.generalLink}
          className={[styles.shot, styles[work.cover.shape]].join(" ")}
          tabIndex={hidden ? -1 : undefined}
        >
          <LoadingImage src={work.cover.src} />
          <span>{work.title}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Wall = () => {
  const { t } = useLang();

  return (
    <section className={styles.section} id="wall">
      <div className={styles.intro}>
        <h2 className={styles.heading}>{t("Proof, with the lights on.", "Laf değil, ekran.")}</h2>
        <p className={styles.lead}>
          {t(
            "Real screens from real projects. Stop one to look closer, or open it for the rest.",
            "Gerçek projelerden gerçek ekranlar. Yakından bakmak için durdur, devamı için aç.",
          )}
        </p>
      </div>
      {rows.map((items, i) => (
        <div key={i} className={styles.row}>
          {/* The second set is a copy, so the loop has no seam */}
          <Row items={items} />
          <Row items={items} hidden />
        </div>
      ))}
    </section>
  );
};

export default Wall;
