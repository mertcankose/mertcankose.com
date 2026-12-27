import Character from "../Character";
import styles from "../Hero/style.module.css";

/* The home page hero, for every other page: a handwritten hello, a two-line title and a drawing */
const PageHero = ({ hello, title, accent, intro, pose, figure, wide, children }) => (
  <section className={[styles.hero, styles.page, wide && styles.wide].filter(Boolean).join(" ")}>
    <div className={styles.text}>
      <div className={styles.hello}>{hello}</div>
      <h1 className={styles.title}>
        <span>{title}</span>
        {accent && <em>{accent}</em>}
      </h1>
      {intro && <p className={styles.intro}>{intro}</p>}
      {children}
    </div>
    <div className={styles.figure}>{figure ?? <Character pose={pose} />}</div>
  </section>
);

export default PageHero;
