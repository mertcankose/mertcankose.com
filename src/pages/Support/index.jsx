import { Helmet } from "react-helmet";
import { selectedWorks } from "../../constants/work";
import { EMAIL } from "../../constants/contact";
import LoadingImage from "../../components/LoadingImage";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import Reveal from "../../components/Reveal";
import styles from "./style.module.css";

const apps = ["Wove", "Dome", "Flow", "Geno", "Hairy", "Soundify"].map((title) =>
  selectedWorks.find((w) => w.title === title),
);

const Support = () => {
  const { t } = useLang();

  return (
    <>
      <Helmet>
        <title>{t("Support", "Destek")} | Mertcan Köse</title>
        <meta
          name="description"
          content="Need help with one of Mertcan Köse's apps? Send an email and get an answer."
        />
      </Helmet>
      <PageHero
        hello={t("support", "destek")}
        title={t("Something broke?", "Bir şey mi bozuldu?")}
        accent={t("Tell me.", "Söyle bana.")}
        intro={t(
          "Questions, feedback, or just a hello: send me an email and I’ll help. It comes straight to me.",
          "Soru, öneri ya da sadece bir selam: e-posta at, yardımcı olayım. Doğrudan bana gelir.",
        )}
        pose="wave"
      >
        <a href={`mailto:${EMAIL}`} className={styles.button}>
          {t("Write to me", "Bana yaz")}
        </a>
        <p className={styles.email}>{EMAIL}</p>
      </PageHero>
      <section className={styles.section}>
        <div className={styles.inner}>
          <Reveal as="h2" className={styles.heading}>
            {t("Which app is it?", "Hangi uygulama?")}
          </Reveal>
          <p className={styles.lead}>
            {t("Pick one and the email starts with its name on it.", "Birini seç, e-posta onun adıyla başlasın.")}
          </p>
          <ul className={styles.apps}>
            {apps.map((app, i) => (
              <Reveal as="li" key={app.title} delay={i * 80}>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(t(`${app.title} support`, `${app.title} destek`))}`}
                >
                  <LoadingImage src={app.image} />
                  {app.title}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Support;
