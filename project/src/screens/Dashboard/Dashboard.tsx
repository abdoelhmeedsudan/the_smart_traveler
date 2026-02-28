import { Link } from "react-router-dom";

import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { AppLayout } from "../../components/layout";
import { MetricCard } from "../../components/shared";
import { useTranslation } from "../../i18n";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";
import {
  Bell,
  PlusCircle,
  FileText,
  Eye,
  RefreshCw,
  MoreHorizontal,
  FileCheck,
  AlertTriangle,
  Download,
  History,
  ArrowLeft
} from "lucide-react";
import { fontAr } from "../../lib/constants";
import { ToggleTheme } from "../../components/shared/toggle-theme";

  

const mapDates = [
  { label: "دبي - 12 مارس" },
  { label: "النافورة - 25 مارس" },
  { label: "جنيف - 04 أبريل" },
];

const newsItems = [
  {
    title:
      "إدارة الغذاء والدواء الأمريكية تعلن عن عملية تسريع الموافقة على الأدوية",
    time: "قبل 5 ساعات",
    img: '/assets/images/pictures/tree.png',
    source: "Bloomberg", 
    description : "الوكالة تطلق مبادرة جديدة لتسريع وصول الأدوية المبتكرة إلى السوق."
  },
  {
    title: "وزراء صحة دول التعاون الخليجي يجتمعون بشأن تسعير الأدوية الإقليمي",
    time: "قبل 5 ساعات",
      img: '/assets/images/pictures/green-tree.png',
    source: "Gulf news",
    description : "الاجتماع يهدف إلى تعزيز التعاون الإقليمي في مجال تسعير الأدوية وتبادل المعلومات."

  },
  {
    title: "الصين ترفع قيود الاستيراد عن المستلزمات الطبية الرئيسية",
    time: "قبل 6 ساعات",
      img: '/assets/images/pictures/book.png',
    source: "Reuters",
    description : "الخطوة تأتي في إطار جهود الصين لتحسين سلاسل الإمداد الطبية العالمية."
  },
];

const whoAlerts = [
  {
    title: "ارتفاع حالات حمى الضنك في الأمريكتين",
    high: true,
    desc: "ارتفاع غير مسبوق في عدد الحالات في عدد من دول أمريكا اللاتينية.",
    cuntories : ["البرازيل", "المكسيك", "كولومبيا"]
  },
  {
    title: "مراقبة أمراض الجهاز التنفسي في شرق آسيا",
    high: false,
    desc: "استمرار المراقبة لحالات تجمعات غير مفسرة.",
    cuntories : ["الصين", "اليابان", "كوريا الجنوبية"]
  },
];

const latestReports = [
  {
    destination: "الإمارات العربية المتحدة",
    date: "14 فبراير 2024",
    statusKey: "dashboard.completed" as const,
    statusVariant: "completed" as const,
  },
  {
    destination: "سنغافورة",
    date: "10 فبراير 2024",
    statusKey: "dashboard.underReview" as const,
    statusVariant: "review" as const,
  },
];

const sourceColors = [
  { text: "text-red-400", border: "border-red-400", bg: "bg-red-600/10" },
  { text: "text-blue-400", border: "border-blue-400", bg: "bg-blue-600/10" },
  { text: "text-emerald-400", border: "border-emerald-400", bg: "bg-emerald-600/10" },
  { text: "text-amber-400", border: "border-amber-400", bg: "bg-amber-600/10" },
  { text: "text-purple-400", border: "border-purple-400", bg: "bg-purple-600/10" },
  { text: "text-pink-400", border: "border-pink-400", bg: "bg-pink-600/10" },
];

function getSourceColor(index: number) {
  return sourceColors[index % sourceColors.length];
}

export const Dashboard = (): JSX.Element => {

  const t = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const metrics =  [
  {
    labelKey: "dashboard.totalReports",
    value: "24",
    iconBgColor: isDark ? "bg-[#3B82F6]/20" : "bg-[#EFF6FF]",
    icon: FileCheck,
    color: isDark ? "text-white" : "text-[#1E3A8A]",
    iconUrl: `/assets/images/icons/total-reps${isDark ? "" : "-light"}.svg`,
  },
  {
    labelKey: "dashboard.readyReports",
    value: "18",
    iconBgColor: isDark ? "bg-emerald-800/20" : "bg-[#F0FDF4]",
    icon: FileCheck,
    color: "text-emerald-500",
    iconUrl: "/assets/images/icons/verify.svg",
  },
  {
    labelKey: "dashboard.drafts",
    value: "6",
    iconBgColor: isDark ? "bg-amber-800/20" : "bg-[#FFF7ED]",
    icon: FileText,
    color: "text-amber-500",
    iconUrl: "/assets/images/icons/draft.svg",
  },
];
  return (
    <AppLayout>
      <div className={cn(
        "p-4 sm:p-6 md:p-8 space-y-6 md:space-y-8 overflow-auto transition-colors duration-200",
        isDark ? "bg-app-gray-900" : "bg-white"
      )}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1
              className={cn(
                `${fontAr} font-bold text-weight-700 text-[30px] md:text-xl`,
                isDark ? "text-white" : "text-slate-900"
              )}
            >
              {t("dashboard.title")}
            </h1>
            <p className={cn(
              `${fontAr} text-[14px] mt-[8px]`,
              isDark ? "text-slate-500" : "text-slate-600"
            )}>
              {t("dashboard.subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <ToggleTheme />
            <Link to="/reports/new">
              <Button className={cn(
                "inline-flex rounded-[20px] items-center h-[54px] gap-2 px-4 py-2 text-white text-sm transition-colors",
                isDark ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1E3A8A]"
              )}>
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span className={fontAr}>{t("dashboard.newReport")}</span>
              </Button>
            </Link>
            <button
              type="button"
              className={cn(
                "w-[50px] h-[46px] flex justify-center items-center rounded-full transition-colors",
                isDark ? "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80" : "bg-white text-slate-600 hover:bg-slate-200"
              )}
              aria-label={t("dashboard.notifications")}
            >
              <Bell className="w-4 h-4" />
            </button>
            {/* <Avatar className="w-9 h-9 border border-slate-600 shrink-0">
              <AvatarImage src="/profile.svg" />
              <AvatarFallback>MA</AvatarFallback>
            </Avatar> */}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((m) => (
            <MetricCard
              key={m.labelKey}
              label={t(m.labelKey)}
              iconBgColor={m.iconBgColor}
              value={m.value}
              iconUrl={m.iconUrl}
              valueColor={m.color}
            />
          ))}
        </div>

        <Card className={cn(
          "overflow-hidden rounded-xl backdrop-blur transition-colors duration-200",
          isDark ? "bg-[#111827b2] border-[#ffffff14]" : "bg-white border-slate-200"
        )}>
          <CardContent className="p-0">
            <div className={cn(
              "flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b",
              isDark ? "border-[#ffffff14]" : "border-slate-200"
            )}>
              <div className="flex items-center gap-2">
                {/* <Globe className="w-5 h-5 text-slate-400 shrink-0" /> */}
                <img src={`/assets/images/icons/${isDark ? "world.png" : "world.svg"}`} alt="World Icon" />
                <h2 className={cn(
                  `${fontAr} font-semibold text-base`,
                  isDark ? "text-white" : "text-slate-900"
                )}>
                  {t("dashboard.mapTitle")}
                </h2>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className={cn(
                  "flex items-center gap-1.5 text-xs",
                  isDark ? "text-slate-400" : "text-slate-600"
                )}>
                  <span className="w-2 h-2 rounded-full bg-red-500" />{" "}
                  {t("dashboard.high")}
                </span>
                <span className={cn(
                  "flex items-center gap-1.5 text-xs",
                  isDark ? "text-slate-400" : "text-slate-600"
                )}>
                  <span className="w-2 h-2 rounded-full bg-amber-500" />{" "}
                  {t("dashboard.medium")}
                </span>
                <span className={cn(
                  "flex items-center gap-1.5 text-xs",
                  isDark ? "text-slate-400" : "text-slate-600"
                )}>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />{" "}
                  {t("dashboard.low")}
                </span>
              </div>
            </div>
            <div className={cn(
              "relative h-[540px] md:h-[520px] flex items-center justify-center",
              isDark ? "bg-[#0F172ACC]" : "bg-slate-50"
            )}>
              <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
                <button
                  type="button"
                  className={cn(
                    "w-[40px] h-[40px] rounded font-bold flex items-center justify-center transition-colors",
                    isDark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-white text-slate-600 hover:bg-slate-300"
                  )}
                >
                  +
                </button>
                <button
                  type="button"
                  className={cn(
                    "w-[40px] h-[40px] rounded font-bold flex items-center justify-center transition-colors",
                    isDark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-white text-slate-600 hover:bg-slate-300"
                  )}
                >
                  −
                </button>
              </div>
              <div className="bg-[url('/assets/images/pictures/bg-map.png')]  w-full h-full bg-cover bg-center absolute inset-0 opacity-20"></div>

              <div className={cn(
                "absolute bottom-4 items-center backdrop-blur-sm left-4 right-4 justify-between flex flex-wrap gap-2 p-4 rounded-[16px]",
                isDark ? "bg-[#172033B2]" : "bg-white/80"
              )}>
                <p className={cn(
                  "px-4 flex gap-3 items-center text-sm",
                  isDark ? "text-white" : "text-slate-900"
                )}>
                  <img src={`assets/images/icons/fly${isDark ? '' : '-light'}.svg`} alt="" />

                  {t("dashboard.upcomingDestinations")}
                </p>
                <div className="flex gap-3">
                  {mapDates.map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      className={cn(
                        "px-4 font-bold py-2 rounded-2xl text-sm transition-colors [direction:rtl]",
                        isDark 
                          ? "bg-slate-800 text-slate-300 hover:bg-slate-700" 
                          : "bg-white text-slate-700 hover:bg-slate-200"
                      )}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <Card className={cn(
             "rounded-xl backdrop-blur transition-colors duration-200",
             isDark ? "bg-[#172033]" : "bg-white"
           )}>
            <CardContent className="p-0">
              <div className={cn(
                "flex items-center justify-between p-4",
                isDark ? "bg-[#0F172A66]" : "bg-slate-50"
              )}>
                <div className="flex items-center gap-3">
                  <img src="/assets/images/icons/verify-search.svg" alt="" />
                <h2 className={cn(
                  `${fontAr} font-bold text-lg text-base`,
                  isDark ? "text-white" : "text-slate-900"
                )}>
                  {t("dashboard.whoAlerts")}
                </h2>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className={cn(
                      "p-1.5 rounded transition-colors",
                      isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  {/* <button
                    type="button"
                    className="p-1.5 text-slate-400 hover:text-slate-200 rounded"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button> */}
                </div>
              </div>
              <div className="p-4 space-y-4">
                {whoAlerts.map((a , index) => (
                  <div key={a.title} className="flex gap-3">
                    <div
                      className={`p-2 h-[48px] w-[48px] flex items-center justify-center rounded-[14px] shrink-0 ${a.high ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-orange-500/20 text-orange-400 border border-orange-500/30"}`}
                    >
                     {a.high ? <AlertTriangle className="w-5 h-5" /> : <History className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between ">
                          <h5 className={`${fontAr} ${a.high ? "text-red-400" : "text-orange-400"} text-bold text-[10px]`}>{a.high ? "تحذير عالي" : "تحديث دوري"}</h5>
                          <span className={cn(
                            "text-[10px]",
                            isDark ? "text-slate-400" : "text-slate-500"
                          )}>قبل ساعتين</span>
                      </div>
                      <p
                        className={cn(
                          `${fontAr} text-sm my-[8px] [direction:rtl] leading-relaxed`,
                          isDark ? "text-slate-200" : "text-slate-900"
                        )}
                      >
                        {a.title}
                      </p>
                      <p
                        className={cn(
                          `${fontAr} text-xs mt-1 [direction:rtl]`,
                          isDark ? "text-slate-500" : "text-slate-600"
                        )}
                      >
                        {a.desc}
                      </p>
                      <div >
                        {a.cuntories.map((c) => (
                          <span key={c} className={cn(
                            "inline-block px-3 py-1.5 my-[17px] text-xs rounded-full mr-1 transition-colors",
                            isDark 
                              ? "text-slate-400 bg-slate-800" 
                              : "text-slate-600 bg-slate-200"
                          )}>
                            {c}
                          </span>
                        ))}
                      </div>
                     {index !== whoAlerts.length - 1 && <hr className={isDark ? "border-slate-700" : "border-slate-200"} />}
                    </div>
                  </div>
                ))}
              </div>
              <div className={cn(
                "p-4",
                isDark ? "bg-[#0F172A66]" : "bg-slate-50"
              )}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full font-bold transition-colors",
                    isDark 
                      ? "bg-transparent text-blue-600 hover:bg-transparent" 
                      : "bg-transparent text-[#1E3A8A] hover:bg-transparent"
                  )}
                >
                  <span className={`${fontAr} text-sm`}>
                    {t("dashboard.viewAllAlerts")}
                  </span>
                  {/* <ExternalLink className="w-4 h-4 mr-2 shrink-0" /> */}
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className={cn(
            "rounded-xl backdrop-blur transition-colors duration-200",
            isDark ? "bg-[#172033]" : "bg-white"
          )}>
            <CardContent className="p-0">
              <div className={cn(
                "flex items-center justify-between p-4",
                isDark ? "bg-[#0F172A66]" : "bg-slate-50"
              )}>
                <div className="flex items-center gap-3">
                  <img src="/assets/images/icons/verify-plus.svg" alt="" />
                  <h2
                    className={cn(
                      `${fontAr} font-bold text-lg text-base`,
                      isDark ? "text-white" : "text-slate-900"
                    )}
                  >
                    {t("dashboard.newsTitle")}
                  </h2>
                </div>
                <div className="flex items-center gap-1">
                  {/* <button
                    type="button"
                    className="p-1.5 text-slate-400 hover:text-slate-200 rounded"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button> */}
                  <button
                    type="button"
                    className={cn(
                      "p-1.5 rounded transition-colors",
                      isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="px-[24px] py-4 space-y-[24px]">
                {newsItems.map((n, index) => {
                  const colors = getSourceColor(index);
                  return (
                  <div key={n.title} className="flex gap-3">
                    <div className={cn(
                      "min-w-[62px] max-h-[62px] rounded-xl flex items-center justify-center shrink-0",
                      isDark ? "bg-white" : "bg-slate-100"
                    )}>
                      <img src={n.img} alt={n.title} className="min-w-[62px] max-h-[62px] rounded-xl" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className={`${fontAr} ${colors.text} rounded-full border ${colors.border} ${colors.bg} px-3 py-1 text-xs font-medium`}>{n.source}</span>
                           <p
                        className={cn(
                          `${fontAr} text-xs [direction:rtl]`,
                          isDark ? "text-slate-500" : "text-slate-600"
                        )}
                      >
                        {n.time}
                      </p>
                      </div>
                      <p
                        className={cn(
                          `${fontAr} text-sm [direction:rtl] leading-relaxed mt-2`,
                          isDark ? "text-slate-200" : "text-slate-900"
                        )}
                      >
                        {n.title}
                      </p>
                      <span className={cn(
                        "text-xs",
                        isDark ? "text-slate-400" : "text-slate-600"
                      )}>{n.description}</span>
                    </div>
                  </div>
                );
                })}
              </div>
          <div className={cn(
            "p-4 absolute bottom-0 left-0 right-0",
            isDark ? "bg-[#0F172A66]" : "bg-slate-50"
          )}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full font-bold transition-colors",
                    isDark 
                      ? "bg-transparent text-blue-600 hover:bg-transparent" 
                      : "bg-transparent text-[#1E3A8A] hover:bg-transparent"
                  )}
                >
                  <span className={`${fontAr} text-sm`}>
                    {t("dashboard.viewAllNews")}
                  </span>
                  {/* <ExternalLink className="w-4 h-4 mr-2 shrink-0" /> */}
                </Button>
              </div>
            </CardContent>
          </Card>

         
        </div>

        <Card className={cn(
          "rounded-xl backdrop-blur transition-colors duration-200",
          isDark ? "bg-[#111827b2] border-[#ffffff14]" : "bg-white border-slate-200"
        )}>
          <CardContent className="p-0">
            <div className={cn(
              "flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b",
              isDark ? "border-[#ffffff14]" : "border-slate-200"
            )}>
              <h2 className={cn(
                `${fontAr} font-bold text-lg text-base`,
                isDark ? "text-white" : "text-slate-900"
              )}>
                {t("dashboard.latestReports")}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "justify-start sm:justify-end font-bold transition-colors",
                  isDark 
                    ? "text-blue-500 hover:text-slate-200 hover:bg-transparent" 
                    : "text-[#1E3A8A] hover:text-[#1E3A8A] hover:bg-transparent"
                )}
              >
                {t("dashboard.viewAll")}
                <ArrowLeft className="w-4 h-4 ms-1" />
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px]">
                <thead>
                  <tr className={cn(
                    "border-b",
                    isDark ? "border-[#ffffff14]" : "border-slate-200"
                  )}>
                    <th className={cn(
                      "text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium",
                      isDark ? "text-slate-400" : "text-slate-600"
                    )}>
                      {t("dashboard.destination")}
                    </th>
                    <th className={cn(
                      "text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium",
                      isDark ? "text-slate-400" : "text-slate-600"
                    )}>
                      {t("dashboard.date")}
                    </th>
                    <th className={cn(
                      "text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium",
                      isDark ? "text-slate-400" : "text-slate-600"
                    )}>
                      {t("dashboard.status")}
                    </th>
                    <th className={cn(
                      "text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium",
                      isDark ? "text-slate-400" : "text-slate-600"
                    )}>
                      {t("dashboard.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {latestReports.map((r) => (
                    <tr
                      key={r.destination}
                      className={cn(
                        "border-b transition-colors",
                        isDark 
                          ? "border-[#ffffff0a] hover:bg-[#ffffff05]" 
                          : "border-slate-200 hover:bg-slate-50"
                      )}
                    >
                      <td className={cn(
                        "py-3 px-2 md:px-4 flex items-center gap-3 text-xs md:text-sm",
                        isDark ? "text-slate-200" : "text-slate-900"
                      )}>
                        <img src="assets/images/icons/pdf.svg" alt="" />
                        {r.destination}
                      </td>
                      <td className={cn(
                        "py-3 px-2 md:px-4 text-xs md:text-sm",
                        isDark ? "text-slate-400" : "text-slate-600"
                      )}>
                        {r.date}
                      </td>
                      <td className="py-3 px-2 md:px-4">
                        <Badge
                          className={
                            r.statusVariant === "completed"
                              ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                              : "bg-amber-500/20 text-amber-400 border-amber-500/30"
                          }
                        >
                          {t(r.statusKey)}
                        </Badge>
                      </td>
                      <td className="py-3 px-2 md:px-4">
                        <div className="flex gap-1 justify-start">
                          <button
                            type="button"
                            className={cn(
                              "p-2 rounded-lg transition-colors",
                              isDark 
                                ? "text-slate-400 hover:text-slate-200" 
                                : "text-slate-500 hover:text-slate-700"
                            )}
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            className={cn(
                              "p-2 rounded-lg transition-colors",
                              isDark 
                                ? "text-slate-400 hover:text-slate-200" 
                                : "text-slate-500 hover:text-slate-700"
                            )}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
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
