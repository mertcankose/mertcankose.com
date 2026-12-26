import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { selectedWorks } from "../../constants/work";
import Character from "../Character";
import styles from "./style.module.css";

const EMAIL = "mertcankose142@gmail.com";

// Ideas that really came true: each one points at the finished project
const ideas = [
  ["an app that writes rap songs", "FlowAI"],
  ["put my face in any photo", "Geno AI"],
  ["the weather on a 3D globe", "Weather"],
  ["try a hair colour before I dye it", "Hair Color"],
  ["a site that mints my own token", "Ton Minter"],
  ["bedtime stories for grown-ups", "Storify"],
].map(([text, title]) => ({ text, work: selectedWorks.find((w) => w.title === title) }));

const TYPE_MS = 45;
const HOLD_MS = 2800;

const Hero = () => {
  const inputRef = useRef(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  // The demo stops as soon as the visitor has something to say
  const paused = focused || value !== "";
  const idea = ideas[index];
  const done = typed >= idea.text.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(idea.text.length);
      return;
    }
    if (paused) return;
    const id = setTimeout(
      () => {
        if (!done) return setTyped(typed + 1);
        setIndex((index + 1) % ideas.length);
        setTyped(0);
      },
      done ? HOLD_MS : TYPE_MS
    );
    return () => clearTimeout(id);
  }, [typed, index, paused]);

  const submit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return inputRef.current.focus();
    const subject = encodeURIComponent("I have an idea");
    const body = encodeURIComponent(`Hi Mertcan,\n\nCan you build this?\n\n${text}\n`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.hello}>hi, I’m Mertcan.</p>
        <h1 className={styles.title}>
          <span>Got an idea?</span>
          <em>Consider it built.</em>
        </h1>
        <p className={styles.intro}>
          I build with AI, so I move fast and I don’t have to stick to one kind of thing. Apps, sites, games, bots, or
          something nobody has a name for yet.
        </p>

        <form className={styles.form} onSubmit={submit}>
          <label htmlFor="idea" className={styles.label}>what should I build?</label>
          <div className={styles.box}>
            <input
              id="idea"
              ref={inputRef}
              value={value}
              autoComplete="off"
              maxLength={300}
              placeholder={paused ? "Your idea, in a sentence" : idea.text.slice(0, typed)}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <button type="submit">Build it</button>
          </div>
          <div className={styles.answer}>
            {paused ? (
              <span>“Build it” opens an email to me with your idea in it.</span>
            ) : (
              done && (
                <Link to={idea.work.generalLink} className={styles.built}>
                  <img src={idea.work.image} alt="" />
                  <span>Already did. It’s called <strong>{idea.work.title}</strong></span>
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
