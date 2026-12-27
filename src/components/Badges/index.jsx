import { useEffect, useRef, useState } from "react";
import { allCareers } from "../../constants/career";
import { useLang } from "../../context/lang";
import LoadingImage from "../LoadingImage";
import Reveal from "../Reveal";
import styles from "./style.module.css";

/* Arrows and a slider for the rail. The slider mirrors the scroll position, so swiping moves it too. */
const RailControls = ({ railRef }) => {
  const { t } = useLang();
  const [{ position, max }, setScroll] = useState({ position: 0, max: 0 });

  useEffect(() => {
    const rail = railRef.current;
    const update = () => setScroll({ position: Math.round(rail.scrollLeft), max: rail.scrollWidth - rail.clientWidth });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);

  // One badge and its gap at a time
  const step = (direction) => {
    const [first, second] = railRef.current.children;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    railRef.current.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior });
  };

  if (max <= 0) return null;

  return (
    <div className={styles.controls}>
      <button
        type="button"
        aria-label={t("Previous badges", "Önceki kartlar")}
        disabled={position <= 1}
        onClick={() => step(-1)}
      >
        <Arrow flip />
      </button>
      <input
        type="range"
        min="0"
        max={max}
        value={Math.min(position, max)}
        aria-label={t("Scroll through the badges", "Kartlar arasında kaydır")}
        onChange={(e) => railRef.current.scrollTo({ left: Number(e.target.value), behavior: "instant" })}
      />
      <button
        type="button"
        aria-label={t("Next badges", "Sonraki kartlar")}
        disabled={position >= max - 1}
        onClick={() => step(1)}
      >
        <Arrow />
      </button>
    </div>
  );
};

const Arrow = ({ flip }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={flip && { transform: "scaleX(-1)" }}
  >
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

const Badges = ({ wall = false }) => {
  const { t } = useLang();
  const railRef = useRef(null);

  return (
    <section className={styles.section} id="career">
      <div className={styles.intro}>
        <h2 className={styles.heading}>
          {wall ? t("Newest first.", "En yeniden başla.") : t("I kept all the badges.", "Kartların hepsi bende.")}
        </h2>
        <p className={styles.lead}>
          {wall
            ? t("The yellow one is the one I’m wearing now.", "Sarı olan, şu an boynumda.")
            : t(
                "Places I’ve worked, newest first. The one on the left is the one I’m wearing now.",
                "Çalıştığım yerler, en yeniden eskiye. En soldaki şu an boynumda.",
              )}
        </p>
      </div>

      <ul
        ref={railRef}
        className={wall ? styles.wall : styles.rail}
        tabIndex={wall ? undefined : 0}
        aria-label={t("Work experience", "İş deneyimi")}
      >
        {allCareers
          .map((job) => ({ ...job, key: job.title, ...t({}, job.tr) }))
          .map((job, i) => (
            <Reveal as="li" key={job.key} delay={(i % 4) * 90} className={styles.hanger}>
              <div className={styles.lanyard}>
                <span className={styles.strap} aria-hidden="true" />
                <article className={[styles.badge, job.current && styles.current].filter(Boolean).join(" ")}>
                  <span className={styles.slot} aria-hidden="true" />
                  <div className={[styles.logo, job.darkLogo && styles.dark].filter(Boolean).join(" ")}>
                    <LoadingImage src={job.logo} />
                  </div>
                  <h3 className={styles.title}>{job.title}</h3>
                  <p className={styles.role}>{job.role}</p>
                  <p className={styles.description}>{job.description}</p>
                  <time className={styles.date}>{job.date}</time>
                </article>
              </div>
            </Reveal>
          ))}
      </ul>
      {!wall && <RailControls railRef={railRef} />}
    </section>
  );
};

export default Badges;
