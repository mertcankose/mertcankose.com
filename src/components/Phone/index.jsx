import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { selectedWorks } from "../../constants/work";
import { social } from "../../constants/social";
import styles from "./style.module.css";

const apps = selectedWorks.filter((w) => w.type === "mobile" && (w.appStore || w.playStore)).slice(0, 12);

const ankaraTime = () =>
  new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" });

const Phone = () => {
  const [open, setOpen] = useState(null);
  const [time, setTime] = useState(ankaraTime);

  useEffect(() => {
    const id = setInterval(() => setTime(ankaraTime()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={styles.section} id="apps">
      <div className={styles.text}>
        <h2 className={styles.heading}>Go on, use my phone.</h2>
        <p className={styles.lead}>
          Everything on it is an app I built or helped build, and every one of them made it to a store. Tap an icon to
          see what it does.
        </p>
        <p className={styles.note}>(please don’t read my messages)</p>
      </div>

      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.status}>
            <span>{time}</span>
            <span className={styles.island} aria-hidden="true" />
            <span>Ankara</span>
          </div>

          {open ? (
            <div className={styles.app} key={open.title}>
              <button type="button" className={styles.back} onClick={() => setOpen(null)} autoFocus>
                ‹ Home
              </button>
              <img src={open.image} alt="" className={styles.appIcon} />
              <h3 className={styles.appTitle}>{open.title}</h3>
              <p className={styles.appText}>{open.description}</p>
              <p className={styles.appTags}>{open.tags.join(", ")}</p>
              <div className={styles.appLinks}>
                {open.appStore && <a href={open.appStore} target="_blank" rel="noopener noreferrer">App Store</a>}
                {open.playStore && <a href={open.playStore} target="_blank" rel="noopener noreferrer">Google Play</a>}
                <Link to={open.generalLink}>Screenshots</Link>
              </div>
            </div>
          ) : (
            <div className={styles.home}>
              <div className={styles.widget}>
                <span className={styles.bars} aria-hidden="true"><i /><i /><i /><i /></span>
                <span>
                  <strong>Maraton</strong>
                  <small>Ati 242</small>
                </span>
              </div>
              <div className={styles.grid}>
                {apps.map((app) => (
                  <button key={app.title} type="button" className={styles.icon} onClick={() => setOpen(app)}>
                    <img src={app.image} alt="" loading="lazy" />
                    <span>{app.title}</span>
                  </button>
                ))}
              </div>
              <div className={styles.dock}>
                {social.slice(0, 4).map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Phone;
