"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS, type Locale } from "@/data/i18n";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof TRANSLATIONS)[Locale];
};

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  t: TRANSLATIONS.en,
});

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem("ae_locale");
    if (saved === "hi" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  if (
    typeof navigator !== "undefined" &&
    navigator.language?.toLowerCase().startsWith("hi")
  ) {
    return "hi";
  }
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const detected = detectInitialLocale();
    if (detected !== "en") {
      const id = window.requestAnimationFrame(() => {
        setLocaleState(detected);
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem("ae_locale", next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLocale = () => setLocale(locale === "en" ? "hi" : "en");

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, toggleLocale, t: TRANSLATIONS[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
