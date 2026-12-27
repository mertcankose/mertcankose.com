import { useState } from "react";
import { Helmet } from "react-helmet";
import { PhotoView } from "react-photo-view";
import { Link, useParams } from "react-router-dom";
import { allWorks } from "../../constants/work";
import { covers } from "../../constants/covers";
import { ReactComponent as Apple } from "../../assets/icons/apple.svg";
import { ReactComponent as PlayStore } from "../../assets/icons/playstore.svg";
import { ReactComponent as Github } from "../../assets/icons/github.svg";
import { ReactComponent as Web } from "../../assets/icons/web.svg";
import Contact from "../../components/Contact";
import LoadingImage from "../../components/LoadingImage";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import Reveal from "../../components/Reveal";
import NotFound from "../NotFound";
import styles from "./style.module.css";

const stores = [
  ["appStore", "App Store", Apple],
  ["playStore", "Google Play", PlayStore],
  ["webLink", "Website", Web, "Web sitesi"],
  ["githubLink", "GitHub", Github],
];

// Some projects only have their icon as a photo, and some list the same photo twice
const getPhotos = (work) => [
  ...new Set(
    Object.keys(work)
      .filter((key) => key.startsWith("photo") && work[key] && work[key] !== work.image)
      .map((key) => work[key]),
  ),
];

const Shot = ({ src, alt, shape: initial }) => {
  const [shape, setShape] = useState(initial);

  return (
    <Reveal as="li" className={styles[shape]}>
      <PhotoView src={src}>
        <LoadingImage
          src={src}
          alt={alt}
          onLoad={({ target }) => setShape(target.naturalHeight > target.naturalWidth ? "tall" : "wide")}
        />
      </PhotoView>
    </Reveal>
  );
};

const WorkDetail = () => {
  const { t, describe } = useLang();
  const { name } = useParams();
  const index = allWorks.findIndex((w) => w.name === name);
  if (index === -1) return <NotFound />;

  const work = allWorks[index];
  const next = allWorks[(index + 1) % allWorks.length];
  const photos = getPhotos(work);
  const cover = covers[work.name];

  return (
    <article key={name}>
      <Helmet>
        <title>{`${work.title} | Mertcan Köse`}</title>
        <meta name="description" content={describe(work)} />
      </Helmet>
      <PageHero
        hello={<Link to="/work">‹ {t("all work", "bütün işler")}</Link>}
        title={work.title}
        wide={cover?.shape === "wide"}
        intro={describe(work)}
        figure={
          <div className={styles.poster}>
            <LoadingImage
              src={cover ? work.photo1 : work.image}
              loading="eager"
              className={styles[`${cover?.shape ?? "icon"}Poster`]}
            />
          </div>
        }
      >
        <div className={styles.links}>
          {stores
            .filter(([key]) => work[key])
            .map(([key, label, Icon, labelTr = label]) => (
              <a key={key} href={work[key]} target="_blank" rel="noopener noreferrer">
                <Icon width="22" height="22" aria-hidden="true" />
                {t(label, labelTr)}
              </a>
            ))}
        </div>
        <p className={styles.madeWith}>{t("made with:", "bunlarla yapıldı:")}</p>
        <p>{work.tags.join(", ")}</p>
      </PageHero>

      {(photos.length > 0 || work.text) && (
        <section className={styles.gallery}>
          <div className={styles.inner}>
            <h2 className={styles.heading}>{t("A closer look.", "Yakından bak.")}</h2>
            {work.text &&
              work.text.split("\n").map((p, i) => (
                <p key={i} className={styles.paragraph}>
                  {p}
                </p>
              ))}
            <ul className={styles.shots}>
              {photos.map((src, i) => (
                <Shot
                  key={src}
                  src={src}
                  alt={`${work.title} ${t("screenshot", "ekran görüntüsü")} ${i + 1}`}
                  shape={cover?.shape ?? "wide"}
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      <Link to={next.generalLink} className={styles.next}>
        <span className={styles.nextInner}>
          <small>{t("next one", "sıradaki")}</small>
          <strong>{next.title}</strong>
          <img src={next.image} alt="" loading="lazy" />
        </span>
      </Link>
      <Contact />
    </article>
  );
};

export default WorkDetail;
