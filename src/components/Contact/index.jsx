import { logEvent } from "firebase/analytics";
import { analytics } from "../../firebase";
import { skills } from "../../constants/skills";
import { successMessage, errorMessage } from "../../helpers/toast";
import Character from "../Character";
import styles from "./style.module.css";

const EMAIL = "mertcankose142@gmail.com";

const Contact = () => {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      successMessage("Email copied");
    } catch {
      errorMessage(`Couldn’t copy. It’s ${EMAIL}`);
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
        <div className={styles.text}>
          <h2 className={styles.heading}>Your turn.</h2>
          <p className={styles.lead}>
            I’m freelancing, so I’m open to new projects. Big, small, strange or only half an idea, tell me about it.
          </p>
          <div className={styles.actions}>
            <a href={`mailto:${EMAIL}`} className={styles.primary}>Write to me</a>
            <button type="button" onClick={copyEmail}>Copy email</button>
            <a href="/MertcanKose_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={trackCV}>View CV</a>
          </div>
          <p className={styles.stackTitle}>what I usually reach for:</p>
          <p className={styles.stack}>{skills.map((s) => s.text.split(/\s*\|\s*/).join(", ")).join(", ")}</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
