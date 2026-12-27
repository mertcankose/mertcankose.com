import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { selectedWorks } from "../../constants/work";
import { EMAIL } from "../../constants/contact";
import { useLang } from "../../context/lang";
import Character from "../Character";
import styles from "./style.module.css";

// Ideas that really came true: each one points at the finished project
const ideas = [
  ["an app that writes me songs", "bana şarkı yazan bir uygulama", "flowai"],
  ["make my photos move", "fotoğraflarım hareket etsin", "wove"],
  ["redecorate my room from one photo", "odamı tek fotoğrafla yenile", "dome"],
  ["the weather on a 3D globe", "3D dünyada hava durumu", "weather"],
  ["try a hair colour before I dye it", "saçımı boyatmadan rengi göreyim", "hairy"],
  ["a site that mints my own token", "kendi token’ımı basan bir site", "tonminter"],
  ["rain, waves and a bedtime story", "yağmur, dalga ve bir uyku masalı", "storify"],
].map(([en, tr, name]) => ({ en, tr, work: selectedWorks.find((w) => w.generalLink === `/work/${name}`) }));

const TYPE_MS = 45;
const HOLD_MS = 2800;

const Hero = () => {
  const { t } = useLang();
  const inputRef = useRef(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  // The demo stops as soon as the visitor has something to say
  const paused = focused || value !== "";
  const idea = ideas[index];
  const ideaText = t(idea.en, idea.tr);
  const done = typed >= ideaText.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(ideaText.length);
      return;
    }
    if (paused) return;
    const id = setTimeout(
      () => {
        if (!done) return setTyped(typed + 1);
        setIndex((index + 1) % ideas.length);
        setTyped(0);
      },
      done ? HOLD_MS : TYPE_MS,
    );
    return () => clearTimeout(id);
  }, [typed, index, paused, ideaText]);

  const submit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return inputRef.current.focus();
    const subject = encodeURIComponent(t("I have an idea", "Bir fikrim var"));
    const body = encodeURIComponent(
      t(`Hi Mertcan,\n\nCan you build this?\n\n${text}\n`, `Merhaba Mertcan,\n\nBunu yapabilir misin?\n\n${text}\n`),
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.hello}>{t("hi, I’m Mertcan.", "selam, ben Mertcan.")}</p>
        <h1 className={styles.title}>
          <span>{t("Got an idea?", "Fikrin mi var?")}</span>
          <em>{t("Consider it built.", "Yapıldı bil.")}</em>
        </h1>
        <p className={styles.intro}>
          {t(
            "I build with AI, so I move fast and I don’t have to stick to one kind of thing. Apps, sites, games, bots, or something nobody has a name for yet.",
            "Yapay zekayla geliştiriyorum, o yüzden hızlıyım ve tek bir işe bağlı değilim. Uygulama, site, oyun, bot ya da henüz adı konmamış bir şey.",
          )}
        </p>

        <form className={styles.form} onSubmit={submit}>
          <label htmlFor="idea" className={styles.label}>
            {t("what should I build?", "ne yapayım?")}
          </label>
          <div className={styles.box}>
            <input
              id="idea"
              ref={inputRef}
              value={value}
              autoComplete="off"
              maxLength={300}
              placeholder={paused ? t("Your idea, in a sentence", "Fikrin, tek cümleyle") : ideaText.slice(0, typed)}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <button type="submit">{t("Build it", "Yap")}</button>
          </div>
          <div className={styles.answer}>
            {paused ? (
              <span>
                {t(
                  "“Build it” opens an email to me with your idea in it.",
                  "“Yap” dersen fikrin bana e-posta olarak açılır.",
                )}
              </span>
            ) : (
              done && (
                <Link to={idea.work.generalLink} className={styles.built}>
                  <img src={idea.work.image} alt="" />
                  <span>
                    {t("Already did. It’s called", "Yaptım bile. Adı")} <strong>{idea.work.title}</strong>
                  </span>
                </Link>
              )
            )}
          </div>
        </form>
      </div>
      <div className={styles.figure}>
        <Character pose="everything" />
      </div>
    </section>
  );
};

export default Hero;
