import { lazy, useEffect } from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import PrivateRoutes from "./utils/private-route";
import { Toaster } from "react-hot-toast";
import { LangProvider } from "./context/lang";
import { StoreProvider } from "./context/store";

const pages = {
  home: () => import("./pages/Home"),
  work: () => import("./pages/Work"),
  workDetail: () => import("./pages/WorkDetail"),
  career: () => import("./pages/Career"),
  about: () => import("./pages/About"),
  support: () => import("./pages/Support"),
  notFound: () => import("./pages/NotFound"),
};

const Home = lazy(pages.home);
const Work = lazy(pages.work);
const WorkDetail = lazy(pages.workDetail);
const Career = lazy(pages.career);
const About = lazy(pages.about);
const Support = lazy(pages.support);
const NotFound = lazy(pages.notFound);

// RootLayout holds the Suspense boundary, so every page shares one skeleton
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route element={<PrivateRoutes />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="work/:name" element={<WorkDetail />} />
        <Route path="about" element={<About />} />
        <Route path="support" element={<Support />} />
        <Route path="career" element={<Career />} />
        <Route path="/public/privacy-policy.html" />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

const App = () => {
  // Once the first page is up, fetch the others so moving around feels instant
  useEffect(() => {
    const id = setTimeout(() => Object.values(pages).forEach((load) => load().catch(() => {})), 2000);
    return () => clearTimeout(id);
  }, []);

  return (
    <LangProvider>
      <StoreProvider>
        <RouterProvider router={router} />
        <Toaster />
      </StoreProvider>
    </LangProvider>
  );
};

export default App;
