import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { worksTr } from "../constants/work.tr";

const KEY = "lang";
const LangContext = createContext(null);

const stored = () => {
  try {
    return localStorage.getItem(KEY) === "tr" ? "tr" : "en";
  } catch {
    return "en";
  }
};

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(stored);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // Private mode: the choice just lasts for this visit
    }
  }, [lang]);

  // Both languages sit side by side where they are used: t("Write to me", "Bana yaz")
  const t = useCallback((en, tr) => (lang === "tr" ? tr : en), [lang]);
  const describe = useCallback(
    (work) => t(work.description, worksTr[work.generalLink.split("/").pop()] ?? work.description),
    [t],
  );
  const value = useMemo(() => ({ lang, setLang, t, describe }), [lang, t, describe]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
