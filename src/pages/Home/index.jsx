import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useLang } from "../../context/lang";
import Hero from "../../components/Hero";
import Process from "../../components/Process";
import Phone from "../../components/Phone";
import Badges from "../../components/Badges";
import WebWork from "../../components/WebWork";
import Wall from "../../components/Wall";
import Contact from "../../components/Contact";

const Home = () => {
  const { t } = useLang();
  const { hash, key } = useLocation();

  // The page is lazy loaded, so the browser can't resolve the anchor by itself
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <>
      <Helmet>
        <title>
          {t(
            "Mertcan Köse | I build your idea, fast, with AI",
            "Mertcan Köse | Fikrini yapay zekayla, hızlıca yaparım",
          )}
        </title>
        <meta
          name="description"
          content={t(
            "Mertcan Köse - freelance software engineer in Ankara. Bring any idea, and I build it fast with AI.",
            "Mertcan Köse, Ankara’da serbest çalışan yazılım mühendisi. Fikrini getir, yapay zekayla hızlıca yapayım.",
          )}
        />
      </Helmet>
      <Hero />
      <Process />
      <Phone />
      <Badges />
      <WebWork />
      <Wall />
      <Contact />
    </>
  );
};

export default Home;
