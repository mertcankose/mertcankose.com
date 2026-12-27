import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import screen from "../../assets/images/flow/player.webp";
import { useLang } from "../../context/lang";
import LoadingImage from "../LoadingImage";
import styles from "./style.module.css";

/* One real project, Flow, from the first message to the store */
const steps = [
  {
    title: ["You send me a sentence.", "Bana bir cümle atıyorsun."],
    note: ["that’s the whole brief", "brief bu kadar"],
    text: [
      "No brief, no slide deck. Tell me what you wish existed, the way you’d tell a friend.",
      "Doküman yok, sunum yok. Keşke olsa dediğin şeyi bir arkadaşına anlatır gibi anlat.",
    ],
  },
  {
    title: ["I draw it, badly.", "Çiziyorum, kötü çiziyorum."],
    note: ["version zero", "sıfırıncı sürüm"],
    text: [
      "A rough sketch settles more than a long call. We move things around while moving them is still free.",
      "Kaba bir çizim uzun bir toplantıdan çok şey çözer. Yer değiştirmek bedavayken değiştiriyoruz.",
    ],
  },
  {
    title: ["AI types, I decide.", "Yapay zeka yazıyor, ben karar veriyorum."],
    note: ["the fun part", "en keyifli kısmı"],
    text: [
      "AI does the heavy lifting, so the first working version comes fast. I check, fix and polish every part of it.",
      "Ağır işi yapay zeka yaptığı için ilk çalışan sürüm hızlı geliyor. Her parçasını ben kontrol edip düzeltiyorum.",
    ],
  },
  {
    title: ["You hold it in your hand.", "Artık elinde tutuyorsun."],
    note: ["it really sings!", "gerçekten söylüyor!"],
    text: [
      "Out of my laptop and into a store or onto a domain. This one is called Flow, and yes, it sings.",
      "Laptopumdan çıkıp mağazaya ya da bir alan adına gidiyor. Bunun adı Flow ve evet, şarkı söylüyor.",
    ],
    link: { to: "/work/flowai", text: ["See Flow", "Flow’a bak"] },
  },
];

const code = [
  ["70%", "lamp"],
  ["46%", "white"],
  ["82%", "mint"],
  ["58%", "white"],
  ["74%", "lamp"],
  ["38%", "mint"],
  ["64%", "white"],
];

const Process = () => {
  const { t } = useLang();
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);

  // The scene is pinned while the tall track scrolls by; how far along we are picks the step
  useEffect(() => {
    const update = () => {
      // Leaving the page can still fire one last scroll event
      if (!trackRef.current) return;
      const { top, height } = trackRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - window.innerHeight), 0), 1);
      trackRef.current.style.setProperty("--progress", progress);
      setCurrent(Math.min(Math.floor(progress * steps.length), steps.length - 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (i) => {
    const { top, height } = trackRef.current.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + top + (height - window.innerHeight) * ((i + 0.5) / steps.length) });
  };

  const layer = (i, className) => [styles.layer, className, current === i && styles.shown].filter(Boolean).join(" ");

  return (
    <section className={styles.section} id="process" ref={trackRef}>
      <div className={styles.inner}>
        <div className={styles.stage} aria-hidden="true">
          <p key={current} className={styles.note}>
            {t(...steps[current].note)}
          </p>
          <div className={styles.phone}>
            <div className={styles.screen}>
              <div className={layer(0, styles.chat)}>
                <p>{t("hey, weird question", "selam, garip bir soru")}</p>
                <p>{t("can you make an app that writes songs?", "şarkı yazan bir uygulama yapabilir misin?")}</p>
                <p className={styles.reply}>{t("on it.", "başladım.")}</p>
              </div>

              <div className={layer(1, styles.sketch)}>
                <svg viewBox="0 0 280 560" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  {[
                    "M62 74 Q140 64 220 72 L222 232 Q140 240 60 233 Z",
                    "M196 130 a34 34 0 1 0 -68 0 a34 34 0 1 0 68 0",
                    "M62 214 Q92 168 118 196 T160 206 T221 190",
                    "M64 282 Q140 274 214 283",
                    "M96 312 Q140 307 184 313",
                    "M38 356 Q140 350 244 357 M84 353 a8 8 0 1 0 -16 0 a8 8 0 1 0 16 0",
                    "M168 418 a28 28 0 1 0 -56 0 a28 28 0 1 0 56 0 M133 406 L133 430 L153 418 Z",
                    "M60 418 L82 406 L82 430 Z M220 418 L198 406 L198 430 Z",
                    "M36 484 Q140 476 246 484 L244 528 Q140 535 38 528 Z",
                  ].map((d, i) => (
                    <path key={d} d={d} pathLength="1" style={{ "--i": i }} />
                  ))}
                </svg>
                <span>{t("big cover here!", "büyük kapak buraya!")}</span>
              </div>

              <div className={layer(2, styles.build)}>
                <div className={styles.code}>
                  {code.map(([width, tone], i) => (
                    <i key={i} className={styles[tone]} style={{ "--w": width, "--i": i }} />
                  ))}
                </div>
                <div className={styles.blocks}>
                  {[0, 1, 2, 3].map((i) => (
                    <i key={i} style={{ "--i": i }} />
                  ))}
                </div>
              </div>

              <div className={layer(3, styles.done)}>
                <LoadingImage src={screen} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.text}>
          <h2 className={styles.heading}>{t("From a sentence to a thing.", "Bir cümleden uygulamaya.")}</h2>
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li
                key={step.title[0]}
                className={[styles.step, current === i && styles.active].filter(Boolean).join(" ")}
              >
                <h3>
                  <button type="button" className={styles.stepTitle} onClick={() => goTo(i)}>
                    {t(...step.title)}
                  </button>
                </h3>
                <p className={styles.stepText}>{t(...step.text)}</p>
                {step.link && (
                  <Link to={step.link.to} className={styles.link} onFocus={() => current !== i && goTo(i)}>
                    {t(...step.link.text)}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
