import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "app-locale";

export type Locale = "ar" | "en";
export type Dir = "rtl" | "ltr";

type LanguageContextValue = {
  locale: Locale;
  dir: Dir;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLocale(): Locale {
  if (globalThis.window === undefined) return "ar";
  const stored = globalThis.localStorage.getItem(STORAGE_KEY) as Locale | null;
  if (stored === "ar" || stored === "en") return stored;
  return "ar";
}

function localeToDir(locale: Locale): Dir {
  return locale === "ar" ? "rtl" : "ltr";
}

type LanguageProviderProps = Readonly<{ children: ReactNode }>;

export function LanguageProvider({ children }: LanguageProviderProps): JSX.Element {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const dir = localeToDir(locale);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("dir", dir);
    root.setAttribute("lang", locale === "ar" ? "ar" : "en");
    localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, dir]);

  const setLocaleValue = useCallback((value: Locale) => {
    setLocale(value);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, dir, setLocale: setLocaleValue }),
    [locale, dir, setLocaleValue],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
