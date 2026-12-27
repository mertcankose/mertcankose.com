import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Skeleton from "../components/Skeleton";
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

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <Analytics />
      <Header />
      <main>
        <PhotoProvider>
          <Suspense fallback={<Skeleton />}>
            <Outlet />
          </Suspense>
        </PhotoProvider>
      </main>
      <Footer />
    </>
  );
};

export default RootLayout;
