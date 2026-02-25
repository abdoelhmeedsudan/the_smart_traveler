import { useLanguage } from "../contexts/LanguageContext";
import { t as tRaw, type Locale } from "./translations";

export { translations, t as translate } from "./translations";
export type { Locale } from "./translations";

export function useTranslation(): (key: string) => string {
  const { locale } = useLanguage();
  return (key: string) => tRaw(locale, key);
}
