import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer, Header } from "../components";
import { PhotoProvider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { analytics, logEvent } from "../firebase";

const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    logEvent(analytics, "page_view", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  return null;
};

const RootLayout = () => {
  const { pathname, hash } = useLocation();
  const fullBleed = pathname === "/" || pathname === "/career";

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <Analytics />
      <Header />
      <main className={fullBleed ? undefined : "max-w-[1240px] min-h-[70vh] mx-auto"}>
        <PhotoProvider>
          <Outlet />
        </PhotoProvider>
      </main>
      <Footer />
    </>
  );
};

export default RootLayout;
