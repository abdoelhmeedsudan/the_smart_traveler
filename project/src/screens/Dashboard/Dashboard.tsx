import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { AppLayout } from "../../components/layout";
import { MetricCard } from "../../components/shared";
import { useTranslation } from "../../i18n";
import {
  Bell,
  PlusCircle,
  FileText,
  Eye,
  Globe,
  RefreshCw,
  MoreHorizontal,
  Pill,
  Building2,
  FileCheck,
  AlertTriangle,
  Download,
  ExternalLink,
} from "lucide-react";
import { fontAr } from "../../lib/constants";

const metrics = [
  { labelKey: "dashboard.readyReports", value: "18", icon: FileCheck, color: "text-emerald-500" },
  { labelKey: "dashboard.drafts", value: "6", icon: FileText, color: "text-amber-500" },
  { labelKey: "dashboard.totalReports", value: "24", icon: FileCheck, color: "text-slate-400" },
];

const mapDates = [
  { label: "دبي - 12 مارس" },
  { label: "النافورة - 25 مارس" },
  { label: "جنيف - 04 أبريل" },
];

const newsItems = [
  { title: "إدارة الغذاء والدواء الأمريكية تعلن عن عملية تسريع الموافقة على الأدوية", time: "قبل 5 ساعات", icon: Pill },
  { title: "وزراء صحة دول التعاون الخليجي يجتمعون بشأن تسعير الأدوية الإقليمي", time: "قبل 5 ساعات", icon: Building2 },
  { title: "الصين ترفع قيود الاستيراد عن المستلزمات الطبية الرئيسية", time: "قبل 6 ساعات", icon: FileCheck },
];

const whoAlerts = [
  { title: "ارتفاع حالات حمى الضنك في الأمريكتين", high: true, desc: "ارتفاع غير مسبوق في عدد الحالات في عدد من دول أمريكا اللاتينية." },
  { title: "مراقبة أمراض الجهاز التنفسي في شرق آسيا", high: false, desc: "استمرار المراقبة لحالات تجمعات غير مفسرة." },
];

const latestReports = [
  { destination: "الإمارات العربية المتحدة", date: "14 فبراير 2024", statusKey: "dashboard.completed" as const, statusVariant: "completed" as const },
  { destination: "سنغافورة", date: "10 فبراير 2024", statusKey: "dashboard.underReview" as const, statusVariant: "review" as const },
];

export const Dashboard = (): JSX.Element => {
  const t = useTranslation();
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 md:p-8 space-y-6 md:space-y-8 overflow-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className={`${fontAr} font-bold text-white text-lg md:text-xl`}>{t("dashboard.title")}</h1>
            <p className={`${fontAr} text-slate-400 text-sm mt-0.5`}>{t("dashboard.subtitle")}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Link to="/reports/new">
              <Button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm">
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span className={fontAr}>{t("dashboard.newReport")}</span>
              </Button>
            </Link>
            <button type="button" className="p-2 text-slate-400 hover:text-slate-200 rounded-lg" aria-label={t("dashboard.notifications")}>
              <Bell className="w-5 h-5" />
            </button>
            <Avatar className="w-9 h-9 border border-slate-600 shrink-0">
              <AvatarImage src="/profile.svg" />
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
          {metrics.map((m) => (
            <MetricCard key={m.labelKey} label={t(m.labelKey)} value={m.value} icon={m.icon} iconColor={m.color} />
          ))}
        </div>

        <Card className="overflow-hidden bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
          <CardContent className="p-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b border-[#ffffff14]">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-slate-400 shrink-0" />
                <h2 className={`${fontAr} font-semibold text-white text-base`}>
                  {t("dashboard.mapTitle")}
                </h2>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <span className="w-2 h-2 rounded-full bg-red-500" /> {t("dashboard.high")}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-500" /> {t("dashboard.medium")}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> {t("dashboard.low")}
                </span>
              </div>
            </div>
            <div className="relative h-[240px] sm:h-[280px] md:h-[320px] bg-slate-900/80 flex items-center justify-center">
              <div className="absolute top-4 left-4 flex flex-col gap-1">
                <button type="button" className="w-8 h-8 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700">+</button>
                <button type="button" className="w-8 h-8 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700">−</button>
              </div>
              <svg viewBox="0 0 800 400" className="w-full max-w-3xl h-auto opacity-40" fill="none" stroke="currentColor" strokeWidth="0.5">
                <path d="M150 120 Q200 100 280 130 Q350 150 400 140 Q500 120 550 160 Q600 200 650 180 L700 200 L720 250 L700 300 L650 320 L600 300 L550 280 L500 300 L450 280 L400 300 L350 280 L300 300 L250 280 L200 260 L150 240 Z" className="text-slate-600" />
                <ellipse cx="200" cy="180" rx="80" ry="50" className="text-slate-600" />
                <path d="M500 100 L520 120 L540 110 L560 130 L580 100 L600 120 L620 100 L640 130 L660 110 L680 120 L700 100" className="text-slate-600" />
                <circle cx="180" cy="160" r="4" fill="#22c55e" />
                <circle cx="420" cy="140" r="4" fill="#22c55e" />
                <circle cx="550" cy="200" r="4" fill="#f59e0b" />
                <circle cx="320" cy="220" r="4" fill="#ef4444" />
                <circle cx="600" cy="280" r="4" fill="#f59e0b" />
              </svg>
            </div>
            <div className="flex flex-wrap gap-2 p-4 border-t border-[#ffffff14]">
              {mapDates.map((d) => (
                <button key={d.label} type="button" className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm hover:bg-slate-700 [direction:rtl]">
                  {d.label}
                </button>
              ))}
            </div>
            <p className="px-4 pb-4 text-slate-400 text-sm">
              {t("dashboard.upcomingDestinations")}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 border-b border-[#ffffff14]">
                <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("dashboard.newsTitle")}</h2>
                <div className="flex items-center gap-1">
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 rounded"><RefreshCw className="w-4 h-4" /></button>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 rounded"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {newsItems.map((n) => (
                  <div key={n.title} className="flex gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-slate-400 shrink-0"><n.icon className="w-4 h-4" /></div>
                    <div className="min-w-0">
                      <p className={`${fontAr} text-slate-200 text-sm [direction:rtl] leading-relaxed`}>{n.title}</p>
                      <p className={`${fontAr} text-slate-500 text-xs mt-1 [direction:rtl]`}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-[#ffffff14]">
                <Button variant="outline" className="w-full rounded-lg border-slate-600 text-slate-300 hover:bg-slate-800">
                  <span className={`${fontAr} text-sm`}>{t("dashboard.viewAllNews")}</span>
                  <ExternalLink className="w-4 h-4 mr-2 shrink-0" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 border-b border-[#ffffff14]">
                <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("dashboard.whoAlerts")}</h2>
                <div className="flex items-center gap-1">
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 rounded"><RefreshCw className="w-4 h-4" /></button>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 rounded"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {whoAlerts.map((a) => (
                  <div key={a.title} className="flex gap-3">
                    <div className={`p-2 rounded-lg shrink-0 ${a.high ? "bg-red-500/20 text-red-400" : "bg-slate-800 text-slate-400"}`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`${fontAr} text-slate-200 text-sm [direction:rtl] leading-relaxed`}>{a.title}</p>
                      <p className={`${fontAr} text-slate-500 text-xs mt-1 [direction:rtl]`}>{a.desc}</p>
                      {a.high && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Button size="sm" className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs h-8">{t("dashboard.approve")}</Button>
                          <Button size="sm" variant="outline" className="rounded-lg border-slate-600 text-slate-300 text-xs h-8">{t("dashboard.reject")}</Button>
                          <Button size="sm" variant="outline" className="rounded-lg border-slate-600 text-slate-300 text-xs h-8">{t("dashboard.review")}</Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-[#ffffff14]">
                <Button variant="outline" className="w-full rounded-lg border-slate-600 text-slate-300 hover:bg-slate-800">
                  <span className={`${fontAr} text-sm`}>{t("dashboard.viewAllAlerts")}</span>
                  <ExternalLink className="w-4 h-4 mr-2 shrink-0" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
          <CardContent className="p-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b border-[#ffffff14]">
              <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("dashboard.latestReports")}</h2>
              <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-200 justify-start sm:justify-end">
                {t("dashboard.viewAll")}
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px]">
                <thead>
                  <tr className="border-b border-[#ffffff14]">
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">{t("dashboard.destination")}</th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">{t("dashboard.date")}</th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">{t("dashboard.status")}</th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">{t("dashboard.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {latestReports.map((r) => (
                    <tr key={r.destination} className="border-b border-[#ffffff0a] hover:bg-[#ffffff05]">
                      <td className="py-3 px-2 md:px-4 text-slate-200 text-xs md:text-sm">{r.destination}</td>
                      <td className="py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm">{r.date}</td>
                      <td className="py-3 px-2 md:px-4">
                        <Badge className={r.statusVariant === "completed" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-amber-500/20 text-amber-400 border-amber-500/30"}>
                          {t(r.statusKey)}
                        </Badge>
                      </td>
                      <td className="py-3 px-2 md:px-4">
                        <div className="flex gap-1 justify-end">
                          <button type="button" className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"><Download className="w-4 h-4" /></button>
                          <button type="button" className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"><Eye className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};
