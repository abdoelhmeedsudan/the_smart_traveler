import { Sun, Moon } from "lucide-react";
import { cn } from "../../lib/utils";
import { useTheme } from "../../contexts/ThemeContext";

export function ToggleTheme({ withBg = true }: { withBg?: boolean } = {}): JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? "Light mode" : "Dark mode";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        withBg ? "p-2" : "p-0",
        "rounded-full  h-[46px] w-[50px] flex items-center justify-center transition-colors",
        "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200",
        withBg && "bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80",
      )}
      aria-label={themeLabel}
    >
      {theme === "dark" ? <Sun className={ withBg ? "w-5 h-5" : "w-6 h-6"} /> : <Moon className={withBg ? "w-5 h-5" : "w-6 h-6"} />}
    </button>
  );
}