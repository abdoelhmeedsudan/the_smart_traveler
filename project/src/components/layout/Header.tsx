import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Globe, Sun, Moon, Menu } from "lucide-react";
import { cn } from "../../lib/utils";
import { getBreadcrumb, fontAr } from "../../lib/constants";
import { useTheme } from "../../contexts/ThemeContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTranslation } from "../../i18n";
import type { Locale } from "../../lib/constants";

type HeaderProps = Readonly<{
  breadcrumb?: string;
  onMenuClick?: () => void;
}>;

const iconBtn =
  "p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5";

const LOCALE_OPTIONS: { value: Locale; labelKey: string }[] = [
  { value: "ar", labelKey: "lang.arabic" },
  { value: "en", labelKey: "lang.english" },
];

export function Header({ breadcrumb, onMenuClick }: HeaderProps): JSX.Element {
  const pathname = useLocation().pathname;
  const { locale, dir, setLocale } = useLanguage();
  const t = useTranslation();
  const label = breadcrumb ?? getBreadcrumb(pathname, locale);
  const { theme, toggleTheme } = useTheme();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const themeLabel = theme === "dark" ? t("header.lightMode") : t("header.darkMode");

  return (
    <header
      className={cn(
        "flex items-center justify-between gap-4 h-14 px-4 sm:px-6 border-b shrink-0",
        "border-slate-200 dark:border-[#ffffff0d] bg-white dark:bg-app-gray-900",
      )}
      style={{ direction: dir }}
      role="banner"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
        <p className={cn(fontAr, "text-slate-600 dark:text-slate-400 text-sm truncate")} style={{ direction: dir }} title={label}>
          {label}
        </p>
        {onMenuClick && (
          <button type="button" onClick={onMenuClick} className={cn("lg:hidden", iconBtn)} aria-label={t("header.openMenu")}>
            <Menu className="w-5 h-5 shrink-0" />
          </button>
        )}
      </div>

      <div className="hidden sm:block flex-1 min-w-0" aria-hidden />

      <div className="flex items-center gap-1 shrink-0">
        <div className="relative" ref={langRef}>
          <button
            type="button"
            onClick={() => setLangOpen((o) => !o)}
            className={iconBtn}
            aria-label={t("header.language")}
            aria-expanded={langOpen}
            aria-haspopup="true"
          >
            <Globe className="w-5 h-5" />
          </button>
          {langOpen && (
            <div
              className={cn(
                "absolute top-full mt-1 py-1 rounded-lg shadow-lg border min-w-[120px] z-50",
                "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700",
                dir === "rtl" ? "left-0" : "right-0",
              )}
              role="menu"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="menuitem"
                  className={cn(
                    "w-full px-4 py-2 text-left text-sm transition-colors",
                    "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700",
                    locale === opt.value && "bg-slate-100 dark:bg-slate-700 font-medium",
                  )}
                  onClick={() => {
                    setLocale(opt.value);
                    setLangOpen(false);
                  }}
                >
                  {t(opt.labelKey)}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className={cn(
            "p-2 rounded-full transition-colors",
            "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200",
            "bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80",
          )}
          aria-label={themeLabel}
        >
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
