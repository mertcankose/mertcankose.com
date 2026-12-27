import { useState } from "react";
import { Helmet } from "react-helmet";
import { allWorks } from "../../constants/work";
import { useLang } from "../../context/lang";
import PageHero from "../../components/PageHero";
import WorksGrid from "../../components/WorksGrid";
import Contact from "../../components/Contact";
import styles from "./style.module.css";

const matches = (work, category) => category === "all" || work.type === category || work.type2 === category;

const categories = [
  ["all", "All", "Hepsi"],
  ["mobile", "Mobile", "Mobil"],
  ["web", "Web", "Web"],
  ["blockchain", "Blockchain", "Blokzincir"],
  ["backend", "Backend", "Backend"],
].map(([id, ...label]) => ({ id, label, count: allWorks.filter((w) => matches(w, id)).length }));

const Work = () => {
  const { t } = useLang();
  const [selected, setSelected] = useState("all");

  return (
    <>
      <Helmet>
        <title>{t("Work", "İşler")} | Mertcan Köse</title>
        <meta
          name="description"
          content="Selected and complete work by Mertcan Köse: mobile and web applications shipped across companies and freelance."
        />
      </Helmet>
      <PageHero
        hello={t("all my work", "bütün işlerim")}
        title={t("These were ideas.", "Bunlar fikirdi.")}
        accent={t("Now they’re not.", "Artık değil.")}
        intro={t(
          "Apps, sites, dashboards, smart contracts and a couple of games. Some are for companies, some for clients, and some because I couldn’t help it.",
          "Uygulamalar, siteler, paneller, akıllı sözleşmeler ve birkaç oyun. Kimi şirketler için, kimi müşteriler için, kimi de dayanamadığım için.",
        )}
        pose="tools"
      />
      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.categories} role="group" aria-label={t("Filter projects", "Projeleri filtrele")}>
            {categories.map(({ id, label, count }) => (
              <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
                {t(...label)} <small>{count}</small>
              </button>
            ))}
          </div>
          {/* The key replays the entrance when the filter changes */}
          <WorksGrid key={selected} items={allWorks.filter((w) => matches(w, selected))} />
        </div>
      </section>
      <Contact />
    </>
  );
};

export default Work;
