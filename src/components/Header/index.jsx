import { useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { menu } from "../../constants/menu";
import OutsideAlerter from "../OutsideAlerter";
import StoreContext from "../../context/store";
import styles from "./style.module.css";

const Header = () => {
  const { openMenu, setOpenMenu } = useContext(StoreContext);
  const { key } = useLocation();

  useEffect(() => setOpenMenu(false), [key]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>mertcan köse</Link>
        <OutsideAlerter>
          <nav id="main-nav" className={[styles.nav, openMenu && styles.open].filter(Boolean).join(" ")}>
            {menu.map((item) => (
              <Link key={item.name} to={item.url}>{item.name}</Link>
            ))}
          </nav>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={openMenu}
            aria-controls="main-nav"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? "Close" : "Menu"}
          </button>
        </OutsideAlerter>
        <Link to="/#contact" className={styles.cta}>Write to me</Link>
      </div>
    </header>
  );
};

export default Header;
