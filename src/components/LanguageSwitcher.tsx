import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LANGUAGES, type Language } from "@/lib/translations";

type Props = {
  /** Optional visual tweak for mobile menus where the trigger should fill its row. */
  fullWidth?: boolean;
};

export function LanguageSwitcher({ fullWidth = false }: Props) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close on outside click and Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  const pick = (code: Language) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.languageSwitcher.label}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border border-border/80 bg-background/40 hover:border-gold/60 transition-colors text-sm font-medium text-foreground/90 ${
          fullWidth ? "w-full justify-between" : ""
        }`}
      >
        <span className="flex items-center gap-2">
          <span className="text-base leading-none" aria-hidden="true">
            {current.flag}
          </span>
          <span>{current.label}</span>
        </span>
        <ChevronDown
          size={14}
          className={`text-foreground/60 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.languageSwitcher.label}
          className={`absolute z-50 mt-2 min-w-[140px] rounded-md border border-border/80 bg-background/95 backdrop-blur-md shadow-lg overflow-hidden ${
            fullWidth ? "left-0 right-0" : "right-0"
          }`}
        >
          {LANGUAGES.map((lang) => {
            const selected = lang.code === language;
            return (
              <li key={lang.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => pick(lang.code)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-sm text-left hover:bg-gold/10 transition-colors ${
                    selected ? "text-gold" : "text-foreground/90"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base leading-none" aria-hidden="true">
                      {lang.flag}
                    </span>
                    <span>{lang.label}</span>
                  </span>
                  {selected && <Check size={14} className="text-gold" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
