import { useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { menu } from "../../constants/menu";
import OutsideAlerter from "../OutsideAlerter";
import { useLang } from "../../context/lang";
import StoreContext from "../../context/store";
import styles from "./style.module.css";

const Header = () => {
  const { openMenu, setOpenMenu } = useContext(StoreContext);
  const { lang, setLang, t } = useLang();
  const { key, pathname } = useLocation();

  useEffect(() => setOpenMenu(false), [key]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          mertcan köse
        </Link>
        <OutsideAlerter>
          <nav id="main-nav" className={[styles.nav, openMenu && styles.open].filter(Boolean).join(" ")}>
            {menu.map((item) => (
              <Link key={item.name} to={item.url} aria-current={pathname.startsWith(item.url) ? "page" : undefined}>
                {t(item.name, item.tr)}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={openMenu}
            aria-controls="main-nav"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? t("Close", "Kapat") : t("Menu", "Menü")}
          </button>
        </OutsideAlerter>
        <div className={styles.lang} role="group" aria-label={t("Language", "Dil")}>
          {[
            ["en", "English"],
            ["tr", "Türkçe"],
          ].map(([code, name]) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={name}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <Link to="/#contact" className={styles.cta}>
          {t("Write to me", "Bana yaz")}
        </Link>
      </div>
    </header>
  );
};

export default Header;
