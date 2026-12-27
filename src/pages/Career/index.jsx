import { Helmet } from "react-helmet";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import Badges from "../../components/Badges";
import Contact from "../../components/Contact";

const Career = () => {
  const { t } = useLang();

  return (
    <>
      <Helmet>
        <title>{t("Career", "Kariyer")} | Mertcan Köse</title>
        <meta
          name="description"
          content="The career journey of Mertcan Köse: companies, roles, and projects across mobile and web."
        />
      </Helmet>
      <PageHero
        hello={t("where I’ve been", "nerelerdeydim")}
        title={t("Different doors,", "Kapılar farklı,")}
        accent={t("same curiosity.", "merak aynı.")}
        intro={t(
          "I started by co-founding a student tech crew, then went through security, blockchain, games, finance and a space institute. Every one of them gave me a badge, and I gave none of them back.",
          "Bir öğrenci teknoloji ekibinin kurucularından biri olarak başladım. Sonra güvenlik, blokzincir, oyun, finans ve bir uzay enstitüsünden geçtim. Hepsi bana bir kart verdi, hiçbirini geri vermedim.",
        )}
        pose="badges"
      />
      <Badges wall />
      <Contact />
    </>
  );
};

export default Career;
