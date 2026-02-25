/** صنف الخط العربي المستخدم في الواجهة */
export const fontAr = "[font-family:'IBM_Plex_Sans_Arabic',Helvetica]";

import { t } from "../i18n/translations";
import type { Locale } from "../i18n/translations";

export type { Locale };

const BREADCRUMB_KEYS: Record<string, string> = {
  "/": "breadcrumb.dashboard",
  "/reports": "breadcrumb.reports",
  "/reports/new": "breadcrumb.reportsNew",
  "/assistant": "breadcrumb.assistant",
};

export function getBreadcrumb(pathname: string, locale: Locale = "ar"): string {
  const key = BREADCRUMB_KEYS[pathname] ?? (pathname.startsWith("/reports") ? "breadcrumb.reports" : "breadcrumb.dashboard");
  return t(locale, key);
}
