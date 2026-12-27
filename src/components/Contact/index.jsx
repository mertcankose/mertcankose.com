import { logEvent } from "firebase/analytics";
import { analytics } from "../../firebase";
import { skills } from "../../constants/skills";
import { successMessage, errorMessage } from "../../helpers/toast";
import { EMAIL } from "../../constants/contact";
import { useLang } from "../../context/lang";
import Character from "../Character";
import Reveal from "../Reveal";
import styles from "./style.module.css";

const Contact = () => {
  const { t } = useLang();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      successMessage(t("Email copied", "E-posta kopyalandı"));
    } catch {
      errorMessage(t(`Couldn’t copy. It’s ${EMAIL}`, `Kopyalanamadı. Adres: ${EMAIL}`));
    }
  };

  const trackCV = () =>
    logEvent(analytics, "cv_button_click", {
      action: "view_cv",
      document_type: "pdf",
      document_name: "MertcanKose_Resume.pdf",
      location: window.location.pathname,
    });

  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={styles.figure}>
          <Character pose="wave" />
        </div>
        <Reveal className={styles.text}>
          <h2 className={styles.heading}>{t("Your turn.", "Sıra sende.")}</h2>
          <p className={styles.lead}>
            {t(
              "I’m freelancing, so I’m open to new projects. Big, small, strange or only half an idea, tell me about it.",
              "Serbest çalışıyorum, yeni projelere açığım. Büyük, küçük, tuhaf ya da yarım bir fikir, anlat bana.",
            )}
          </p>
          <div className={styles.actions}>
            <a href={`mailto:${EMAIL}`} className={styles.primary}>
              {t("Write to me", "Bana yaz")}
            </a>
            <button type="button" onClick={copyEmail}>
              {t("Copy email", "E-postayı kopyala")}
            </button>
            <a href="/MertcanKose_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={trackCV}>
              {t("View CV", "CV’ye bak")}
            </a>
          </div>
          <p className={styles.stackTitle}>{t("what I usually reach for:", "elimin altındakiler:")}</p>
          <p className={styles.stack}>{skills.map((s) => s.text.split(/\s*\|\s*/).join(", ")).join(", ")}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
