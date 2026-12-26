import { Link } from "react-router-dom";
import { menu } from "../../constants/menu";
import { social } from "../../constants/social";
import styles from "./style.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <nav className={styles.nav} aria-label="Footer">
        {[...menu, { name: "Support", url: "/support" }].map((item) => (
          <Link key={item.name} to={item.url}>{item.name}</Link>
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

export default Footer;
