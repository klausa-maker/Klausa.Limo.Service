import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANGUAGE,
  translations,
  type Language,
  type TranslationDict,
} from "./translations";

const STORAGE_KEY = "klausa.lang";

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "sr" || value === "ru";
}

function readInitialLanguage(): Language {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
    const browser = window.navigator.language?.slice(0, 2).toLowerCase();
    if (browser === "sr") return "sr";
    if (browser === "ru") return "ru";
  } catch {
    // ignore storage errors (private mode, etc.)
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with the default on the server to avoid hydration mismatch.
  // Sync to the persisted language on the client after mount.
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  useEffect(() => {
    const initial = readInitialLanguage();
    if (initial !== language) {
      setLanguageState(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: translations[language] as TranslationDict,
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export function useT(): TranslationDict {
  return useLanguage().t;
}

/** Simple `{token}` interpolation for short strings. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}

/**
 * Split a title template like "Reserve [your] chauffeur." into three parts.
 * The bracketed portion is rendered with the gold-italic accent style.
 */
export function splitTitle(template: string): {
  pre: string;
  accent: string;
  suf: string;
} {
  const m = template.match(/^([\s\S]*?)\[([^\]]+)\]([\s\S]*)$/);
  if (!m) return { pre: template, accent: "", suf: "" };
  return { pre: m[1], accent: m[2], suf: m[3] };
}
