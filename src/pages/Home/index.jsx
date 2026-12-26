import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import Hero from "../../components/Hero";
import Phone from "../../components/Phone";
import Badges from "../../components/Badges";
import WebWork from "../../components/WebWork";
import Contact from "../../components/Contact";

const Home = () => {
  const { hash, key } = useLocation();

  // The page is lazy loaded, so the browser can't resolve the anchor by itself
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <>
      <Helmet>
        <title>Mertcan Köse | I build your idea, fast, with AI</title>
        <meta
          name="description"
          content="Mertcan Köse - freelance software engineer in Ankara. Bring any idea, and I build it fast with AI."
        />
      </Helmet>
      <Hero />
      <Phone />
      <Badges />
      <WebWork />
      <Contact />
    </>
  );
};

export default Home;
