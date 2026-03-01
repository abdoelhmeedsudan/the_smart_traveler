import { Link } from "react-router-dom";
import { Building2, Calendar, Cloud, Globe, Landmark, MapPin, Plus, Quote, Search, SlidersHorizontal, Users } from "lucide-react";
import { AppLayout } from "../../components/layout";
import { Button } from "../../components/ui/button";
import { useTranslation } from "../../i18n";
import { fontAr } from "../../lib/constants";
import { Input } from "../../components/ui/input";
import { useEffect, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";

export const Reports = (): JSX.Element => {
  const t = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // TODO: Replace with actual reports data from API
  const reports: unknown[] = [{ id: 1, title: "Report 1" }, { id: 2, title: "Report 2" }];
  const [searcTerm, setsSarcTerm] = useState("");
 const [report, setReport] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("selectedReport");
    if (stored) {
      setReport(JSON.parse(stored));
    }
  }, []);
    const cardStyle = cn(
    "rounded-2xl p-6 border transition-colors",
    isDark
      ? "bg-[#0f172a] border-[#334155]"
      : "bg-white border-slate-200"
  );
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
            {report === null ? (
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
             <div className={cn("p-8 max-w-7xl mx-auto space-y-10", fontAr)}>

      {/* Header */}
      <div className={cardStyle}>
        <h1 className="text-2xl font-bold mb-2">
          {report.conference_research.official_name}
        </h1>
        <p className="text-sm opacity-70 mb-6">
          {report.conference_research.theme}
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div className="flex gap-2 items-center">
            <Calendar size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            {report.conference_research.dates}
          </div>
          <div className="flex gap-2 items-center">
            <MapPin size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            {report.conference_research.venue}
          </div>
          <div className="flex gap-2 items-center">
            <Users size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            {report.conference_research.approx_attendees}
          </div>
          <div className="flex gap-2 items-center">
            <Building2 size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            {report.conference_research.organiser}
          </div>
        </div>
      </div>

      {/* Thematic Tracks */}
      <div className={cardStyle}>
        <h2 className="text-lg font-bold mb-4">المسارات الرئيسية</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          {report.conference_research.thematic_tracks.map(
            (track: string, i: number) => (
              <div
                key={i}
                className={cn(
                  "p-4 rounded-xl",
                  isDark ? "bg-[#1e293b]" : "bg-[#F1F5F9]"
                )}
              >
                {track}
              </div>
            )
          )}
        </div>
      </div>

      {/* Country Logistics */}
      <div className={cardStyle}>
        <h2 className="text-lg font-bold mb-4">معلومات الدولة</h2>

        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div className="flex gap-2 items-center">
            <Landmark size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            العاصمة: {report.country_logistics.capital}
          </div>
          <div className="flex gap-2 items-center">
            <Globe size={16} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"}/>
            السكان: {report.country_logistics.population}
          </div>
          <div>
            العملة: {report.country_logistics.currency}
            <div className="opacity-60 text-xs">
              {report.country_logistics.exchange}
            </div>
          </div>
        </div>
      </div>

      {/* weather_forecast */}
      <div className={cardStyle}>
        <h2 className="text-lg font-bold mb-4">الطقس المتوقع</h2>
        <div className="flex items-center gap-3 text-sm">
          <Cloud size={18} className={isDark ? "text-blue-400" : "text-[#1E3A8A]"} />
          {report.weather_forecast.temperature_range_c} 
        </div>
      </div>

      {/* Objectives */}
      <div className={cardStyle}>
        <h2 className="text-lg font-bold mb-4">أهداف الزيارة</h2>
        <ul className="space-y-3 list-disc pr-5 text-sm">
          {report.talking_points.visit_objectives.map((obj: string, i: number) => (
            <li key={i}>{obj}</li>
          ))}
        </ul>
      </div>

      {/* Key Messages */}
      <div className={cardStyle}>
        <h2 className="text-lg font-bold mb-4">الرسائل الرئيسية</h2>
        <div className="space-y-4">
         {report.talking_points.key_messages
  ?.split('\n')
  .map((msg: string) => msg.replace(/^\*\s?/, "").replace(/"/g, "").trim())
  .filter((msg: string) => msg.length > 0)
  .map((msg: string, i: number) => (
    <div
      key={i}
      className={cn(
        "p-4 rounded-xl flex gap-3 text-sm",
        isDark ? "bg-[#1e293b]" : "bg-[#F1F5F9]"
      )}
    >
     
      <Quote size={16}  className={"opacity mt-1 " + (isDark ? "text-blue-400" : "text-[#1E3A8A]" )}/>
     
      <span>{msg}</span>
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
