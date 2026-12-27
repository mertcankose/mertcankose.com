import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import styles from "./style.module.css";

const NotFound = () => {
  const { t } = useLang();

  return (
    <>
      <Helmet>
        <title>{t("Page not found", "Sayfa bulunamadı")} | Mertcan Köse</title>
      </Helmet>
      <PageHero
        hello="404"
        title={t("I haven’t built", "Bu sayfayı")}
        accent={t("this page yet.", "henüz yapmadım.")}
        intro={t(
          "The link may be old, or the idea may be new. If it’s new, you know where to find me.",
          "Bağlantı eski olabilir ya da fikir yenidir. Yeniyse beni nerede bulacağını biliyorsun.",
        )}
        pose="shrug"
      >
        <Link to="/" className={styles.home}>
          {t("Back to the home page", "Ana sayfaya dön")}
        </Link>
      </PageHero>
    </>
  );
};

export default NotFound;
