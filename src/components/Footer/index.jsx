import { Link } from "react-router-dom";
import { menu } from "../../constants/menu";
import { social } from "../../constants/social";
import { useLang } from "../../context/lang";
import styles from "./style.module.css";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.nav} aria-label={t("Footer", "Alt menü")}>
          {[...menu, { name: "Support", tr: "Destek", url: "/support" }].map((item) => (
            <Link key={item.name} to={item.url}>
              {t(item.name, item.tr)}
            </Link>
          ))}
        </nav>
        <div className={styles.social}>
          {social.map((item) => (
            <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
