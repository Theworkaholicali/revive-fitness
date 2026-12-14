import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { i18n } from "@/data/i18n";
import { contactMessage, SITE, whatsappHeroUrl, whatsappUrl } from "@/data/site";

const AppContext = createContext(null);

function getStored(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const stored = getStored("revive_lang");
    return stored === "hi" || stored === "mr" || stored === "en" ? stored : "en";
  });
  const [theme, setTheme] = useState(() => {
    const stored = getStored("revive_theme");
    return stored === "light" || stored === "dark" ? stored : "dark";
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    root.style.backgroundColor = theme === "dark" ? "#0B0B0C" : "#F8F7F5";
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0B0B0C" : "#F8F7F5");
    setStored("revive_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    setStored("revive_lang", lang);
  }, [lang]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const t = useMemo(() => i18n[lang] || i18n.en, [lang]);

  const openWhatsApp = useCallback(
    (kind = "gym") => {
      window.open(whatsappUrl(kind, lang), "_blank", "noopener,noreferrer");
    },
    [lang],
  );

  const openWhatsAppHero = useCallback(() => {
    window.open(whatsappHeroUrl(lang), "_blank", "noopener,noreferrer");
  }, [lang]);

  const openInstagram = useCallback(
    (kind = "gym") => {
      const url = kind === "mgmt" ? SITE.mgmtInstagram : SITE.instagram;
      const message = contactMessage(kind, lang);
      const label = t.toast.copied;
      const done = () => setToast({ id: Date.now(), message: label });
      const fallbackCopy = () => {
        const area = document.createElement("textarea");
        area.value = message;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          done();
        } catch {
          /* clipboard unavailable */
        }
        document.body.removeChild(area);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(done).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [lang, t],
  );

  const value = useMemo(
    () => ({ lang, setLang, theme, toggleTheme, t, toast, openWhatsApp, openWhatsAppHero, openInstagram }),
    [lang, theme, toggleTheme, t, toast, openWhatsApp, openWhatsAppHero, openInstagram],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
