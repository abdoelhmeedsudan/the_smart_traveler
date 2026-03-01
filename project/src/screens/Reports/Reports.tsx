import { Link } from "react-router-dom";
import { Calendar, FileText, MapPin, Plus, Search, SlidersHorizontal, Users } from "lucide-react";
import { AppLayout } from "../../components/layout";
import { Button } from "../../components/ui/button";
import { useTranslation } from "../../i18n";
import { fontAr } from "../../lib/constants";
import { Input } from "../../components/ui/input";
import { useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";

export const Reports = (): JSX.Element => {
  const t = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // TODO: Replace with actual reports data from API
  const reports: unknown[] = [{ id: 1, title: "Report 1" }, { id: 2, title: "Report 2" }];
  const [searcTerm, setsSarcTerm] = useState("");

  return (
    <AppLayout>
         
      <div className={cn(
        "flex flex-col flex-1 overflow-hidden transition-colors duration-200",
        isDark ? "bg-app-gray-900" : "bg-white"
      )}>
        <div className={cn(
          "flex-1 min-h-0  p-4 sm:p-6 md:p-8",
          isDark ? "bg-app-gray-900" : "bg-white"
        )}>
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         
               <div className="relative">
                <Input
                  id="full-name"
                  type="text"
                  value={searcTerm}
                  onChange={(e) => setsSarcTerm(e.target.value)}
                  placeholder={t("header.search")}
                  className={cn(
                    "px-10 rounded-full pl-10 h-11 border transition-colors",
                    isDark 
                      ? "bg-[#172133] text-slate-200 placeholder:text-slate-500 border-slate-700" 
                      : "bg-[#F8FAFC] border-[#E2E8F0] text-slate-800 placeholder:text-slate-500"
                  )}
                />
                <Search className="absolute right-3  top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
        
          <div className="flex items-center gap-2 flex-wrap">
            {/* <ToggleTheme /> */}
                   <button
              type="button"
              className={cn(
                "h-[40px] border flex justify-center px-4 py-2 flex gap-3 items-center rounded-full transition-colors",
                isDark 
                  ? "border-slate-700 bg-slate-800/80 text-slate-400" 
                  : "border-slate-300 bg-slate-100/80 text-slate-600"
              )}
              aria-label={t("reports.filters")}
            >
            <SlidersHorizontal className="w-4 h-4" />
            <span className={fontAr}>{t("reports.filters")}</span>
            </button>
            <Link to="/reports/new">
              <Button className={cn(
                "inline-flex rounded-[20px] items-center h-[40px] gap-2 px-4 py-2 text-white text-sm transition-colors",
                isDark ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1E3A8A] hover:bg-[#1a2f5e]"
              )}>
                <Plus className="w-4 h-4 shrink-0" />
                <span className={fontAr}>{t("dashboard.newReport")}</span>
              </Button>
            </Link>
     
            {/* <Avatar className="w-9 h-9 border border-slate-600 shrink-0">
              <AvatarImage src="/profile.svg" />
              <AvatarFallback>MA</AvatarFallback>
            </Avatar> */}
          </div>
        </div>
          <div className="mt-4">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              {/* <BarChart3 className="w-7 h-7 md:w-8 md:h-8 text-blue-400 shrink-0" /> */}
              <h1 className={cn(
                `${fontAr} font-bold text-xl md:text-2xl`,
                isDark ? "text-white" : "text-slate-900"
              )}>
                {t("breadcrumb.reports")}
              </h1>
            </div>
            <p className={cn(
              `${fontAr} text-sm `,
              isDark ? "text-slate-400" : "text-slate-600"
            )}>
              {t("reports.subtitle")}
            </p>

            {/* Empty State */}
            {reports.length === 0 ? (
              <div className={cn(
                "relative flex flex-col items-center justify-start mt-8 md:mt-10 pt-[166px] min-h-[750px] px-4 border rounded-[32px] transition-colors",
                isDark 
                  ? "bg-slate-900 border-slate-800" 
                  : "bg-slate-50 border-slate-200"
              )}>
              <div className="absolute w-[50%] h-[50%] top-[-10%] left-[-10%] rounded-full blur-[70px] pointer-events-none" style={{backgroundColor: isDark ? "rgba(37, 99, 235, 0.1)" : "rgba(30, 58, 138, 0.08)"}} />
            <div className="absolute w-[40%] h-[40%] top-[70%] left-[50%] rounded-full blur-[70px] pointer-events-none" style={{backgroundColor: "rgba(79, 70, 229, 0.08)"}} />

                <div className="relative mb-6">
                  <div className="absolute inset-0 opacity-10 blur-2xl rounded-full w-40 h-40" style={{background: `linear-gradient(to right, ${isDark ? "#3B82F6" : "#1E3A8A"}, ${isDark ? "#3B82F6" : "#1E3A8A"})`}} />
                    <img width={200} height={200} src="/assets/images/icons/empty-reports.svg" alt="" />
                </div>

                <h2 className={cn(
                  `${fontAr} font-bold text-xl md:text-2xl text-center mb-3`,
                  isDark ? "text-white" : "text-slate-900"
                )}>
                  {t("reports.emptyTitle")}
                </h2>
                <p className={cn(
                  `${fontAr} text-center max-w-md mb-8 text-sm md:text-base`,
                  isDark ? "text-slate-400" : "text-slate-600"
                )}>
                  {t("reports.emptyDescription")}
                </p>

                <Link to="/reports/create">
                  <Button className={cn(
                    "text-white font-semibold h-11 px-6 rounded-lg flex items-center gap-2 transition-colors",
                    isDark ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1E3A8A] hover:bg-[#1a2f5e]"
                  )}>
                    <Plus className="w-5 h-5" />
                    <span className={fontAr}>{t("reports.createNew")}</span>
                  </Button>
                </Link>
              </div>
            ) : (
              <div className={cn(" py-6 space-y-8", fontAr)}>
      
      {/* Header */}
      <div
        className={cn(
          "rounded-2xl p-6 shadow-sm border transition-colors",
          isDark
            ? "bg-[#0f172a] border-[#334155]"
            : "bg-white border-slate-200"
        )}
      >
        <h1 className="text-xl font-bold mb-2">
          القمة العالمية للحكومات 2026
        </h1>

        <div className="flex flex-wrap gap-6 text-sm opacity-80">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>10–12 فبراير 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin  size={16} />
            <span>دبي - الإمارات</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} />
            <span>6,250+ مشارك</span>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "النظام الحكومي",
            value: "اتحاد إماراتي - ملكي شبه دستوري",
          },
          {
            title: "العملة",
            value: "الدرهم الإماراتي (AED)",
          },
          {
            title: "الطقس المتوقع",
            value: "17–30° م - غائم جزئياً",
          },
        ].map((item, i) => (
          <div
            key={i}
            className={cn(
              "rounded-xl p-5 border transition-colors",
              isDark
                ? "bg-[#0f172a] border-[#334155]"
                : "bg-[#F8FAFC] border-slate-200"
            )}
          >
            <p className="text-xs opacity-60 mb-2">{item.title}</p>
            <p className="font-semibold text-sm">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Top Speakers */}
      <div>
        <h2 className="text-lg font-bold mb-4">المتحدثون الرئيسيون</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              name: "Tedros Ghebreyesus",
              org: "WHO",
            },
            {
              name: "Elon Musk",
              org: "Neuralink",
            },
            {
              name: "Sam Altman",
              org: "OpenAI",
            },
            {
              name: "Jensen Huang",
              org: "NVIDIA",
            },
          ].map((speaker, i) => (
            <div
              key={i}
              className={cn(
                "rounded-xl p-4 border transition-all hover:shadow-md",
                isDark
                  ? "bg-[#0f172a] border-[#334155]"
                  : "bg-white border-slate-200"
              )}
            >
              <div className="h-16 w-16 rounded-full bg-slate-300 mb-3" />
              <p className="font-semibold text-sm">{speaker.name}</p>
              <p className="text-xs opacity-60">{speaker.org}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div>
        <h2 className="text-lg font-bold mb-4">التقارير</h2>

        <div className="space-y-4">
          {[
            {
              title: "زيارة القمة العالمية للحكومات 2026",
              status: "Completed",
            },
            {
              title: "تحليل جلسات الذكاء الاصطناعي",
              status: "In Review",
            },
            {
              title: "مذكرة تنظيم الأجهزة الطبية",
              status: "Draft",
            },
          ].map((report, i) => (
            <div
              key={i}
              className={cn(
                "flex justify-between items-center rounded-xl p-4 border",
                isDark
                  ? "bg-[#0f172a] border-[#334155]"
                  : "bg-white border-slate-200"
              )}
            >
              <div className="flex items-center gap-3">
                <FileText size={18} />
                <span className="text-sm font-medium">
                  {report.title}
                </span>
              </div>

              <span
                className={cn(
                  "text-xs px-3 py-1 rounded-full",
                  report.status === "Completed" &&
                    "bg-emerald-100 text-emerald-700",
                  report.status === "In Review" &&
                    "bg-amber-100 text-amber-700",
                  report.status === "Draft" &&
                    "bg-slate-200 text-slate-700"
                )}
              >
                {report.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
