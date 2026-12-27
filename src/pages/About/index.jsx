import { Helmet } from "react-helmet";
import Contact from "../../components/Contact";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import Reveal from "../../components/Reveal";
import styles from "./style.module.css";

const makes = [
  {
    title: ["Mobile apps", "Mobil uygulamalar"],
    text: [
      "This is home. I specialise in React Native, and I take apps all the way to the App Store and Google Play.",
      "Asıl evim burası. React Native’de uzmanım, uygulamaları App Store ve Google Play’e kadar götürüyorum.",
    ],
  },
  {
    title: ["Websites and dashboards", "Siteler ve paneller"],
    text: [
      "Mostly React and Vue, sometimes WordPress. From a one-page site to the system you run your business on.",
      "Çoğunlukla React ve Vue, bazen WordPress. Tek sayfalık siteden işini yürüttüğün sisteme kadar.",
    ],
  },
  {
    title: ["Web3", "Web3"],
    text: [
      "Decentralised apps, DeFi tools and NFT projects, with the smart contracts behind them.",
      "Merkeziyetsiz uygulamalar, DeFi araçları ve NFT projeleri, arkalarındaki akıllı sözleşmelerle birlikte.",
    ],
  },
];

const About = () => {
  const { t } = useLang();

  return (
    <>
      <Helmet>
        <title>{t("About", "Hakkımda")} | Mertcan Köse</title>
        <meta
          name="description"
          content="About Mertcan Köse, a software engineer building beautiful, user-friendly mobile and web applications."
        />
      </Helmet>
      <PageHero
        hello={t("about me", "ben kimim")}
        title={t("Hi, hello and", "Selam, merhaba,")}
        accent={t("welcome, stranger.", "hoş geldin.")}
        intro={t(
          "I’m a software engineer in Ankara. I like making things that look good, work well and don’t need a manual. People bring me ideas, and I turn them into something they can open.",
          "Ankara’da yaşayan bir yazılım mühendisiyim. Güzel görünen, iyi çalışan ve kullanım kılavuzu istemeyen şeyler yapmayı seviyorum. İnsanlar fikirle geliyor, ben onu açıp kullanabilecekleri bir şeye çeviriyorum.",
        )}
        pose="coffee"
      />
      <section className={styles.section}>
        <div className={styles.inner}>
          <Reveal as="h2" className={styles.heading}>
            {t("What I make", "Neler yapıyorum")}
          </Reveal>
          <ul className={styles.list}>
            {makes.map((item, i) => (
              <Reveal as="li" key={item.title[0]} delay={i * 90}>
                <h3>{t(...item.title)}</h3>
                <p>{t(...item.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Contact />
    </>
  );
};

export default About;
