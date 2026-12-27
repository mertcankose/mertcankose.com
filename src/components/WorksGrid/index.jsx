import { Link } from "react-router-dom";
import { covers } from "../../constants/covers";
import { useLang } from "../../context/lang";
import LoadingImage from "../LoadingImage";
import Reveal from "../Reveal";
import styles from "./style.module.css";

const WorksGrid = ({ items = [] }) => {
  const { describe } = useLang();

  return (
    <ul className={styles.grid}>
      {items.map((work, i) => {
        const cover = covers[work.name];
        return (
          <Reveal as="li" key={work.generalLink} delay={(i % 3) * 80} className={styles.item}>
            <Link to={work.generalLink} className={styles.card}>
              <div className={styles.cover}>
                <LoadingImage src={cover?.src ?? work.image} className={styles[cover?.shape ?? "icon"]} />
              </div>
              <h2 className={styles.title}>{work.title}</h2>
              <p className={styles.description}>{describe(work)}</p>
              <p className={styles.tags}>{work.tags.slice(0, 3).join(", ")}</p>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
};

export default WorksGrid;
