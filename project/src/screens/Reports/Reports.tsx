import { Link } from "react-router-dom";
import { BarChart3, Plus, Search, SlidersHorizontal } from "lucide-react";
import { AppLayout } from "../../components/layout";
import { Button } from "../../components/ui/button";
import { useTranslation } from "../../i18n";
import { fontAr } from "../../lib/constants";
import { Input } from "../../components/ui/input";
import { useState } from "react";

export const Reports = (): JSX.Element => {
  const t = useTranslation();

  // TODO: Replace with actual reports data from API
  const reports: unknown[] = [];
  const [searcTerm, setsSarcTerm] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  return (
    <AppLayout>
         
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 min-h-0  p-4 sm:p-6 md:p-8">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         
               <div className="relative">
                <Input
                  id="full-name"
                  type="text"
                  value={searcTerm}
                  onChange={(e) => setsSarcTerm(e.target.value)}
                  placeholder={t("header.search")}
                  className={`${darkMode ? 'px-10 bg-[#172133] rounded-full text-slate-200  placeholder:text-slate-500 pl-10 h-11' : 'px-10 bg-[#F8FAFC] border-[#E2E8F0] text-slate-800 placeholder:text-slate-500 pl-10 h-11'}`}
                />
                <Search className="absolute right-3  top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
        
          <div className="flex items-center gap-2 flex-wrap">
            {/* <ToggleTheme /> */}
                   <button
              type="button"
              className=" h-[40px] border border-slate-700 flex justify-center px-4 py-2 flex gap-3  items-center rounded-full bg-slate-800/80"
              aria-label={t("reports.filters")}
            >
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span >{t("reports.filters")}</span>
            </button>
            <Link to="/reports/new">
              <Button className="inline-flex rounded-[20px] items-center h-[40px] gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm">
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
              <h1 className={`${fontAr} font-bold text-white text-xl md:text-2xl`}>
                {t("breadcrumb.reports")}
              </h1>
            </div>
            <p className={`${fontAr} text-slate-400 text-sm mb-8 md:mb-10`}>
              {t("reports.subtitle") || "عرض وإدارة جميع تقارير السفر الخاصة بك"}
            </p>

            {/* Empty State */}
            {reports.length === 0 ? (
              <div className="relative flex flex-col items-center justify-start pt-[166px] min-h-[750px] px-4 bg-slate-900 border border-slate-800 rounded-[32px]">
              <div className="absolute w-[50%] h-[50%] top-[-10%] left-[-10%] bg-[#2563eb1a] rounded-full blur-[70px] pointer-events-none" />
            <div className="absolute w-[40%] h-[40%] top-[70%] left-[50%] bg-[#4f46e51a] rounded-full blur-[70px] pointer-events-none" />

                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-10 blur-2xl rounded-full w-40 h-40" />
                    <img width={200} height={200} src="/assets/images/icons/empty-reports.svg" alt="" />
                </div>

                <h2 className={`${fontAr} font-bold text-white text-xl md:text-2xl text-center mb-3`}>
                  {t("reports.emptyTitle") || "لا توجد تقارير بعد"}
                </h2>
                <p className={`${fontAr} text-slate-400 text-center max-w-md mb-8 text-sm md:text-base`}>
                  {t("reports.emptyDescription") || "ابدأ بإنشاء تقريرك الأول لاستكشاف جميع الميزات. بمجرد إنشاء التقرير، ستتمكن من الوصول إلى ملخصات تنفيذية وأدوات تحليل متقدمة."}
                </p>

                <Link to="/reports/create">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 px-6 rounded-lg flex items-center gap-2 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span className={fontAr}>{t("reports.createNew") || "إنشاء تقرير جديد"}</span>
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid gap-4">
                {/* Reports list will go here */}
                <p className={`${fontAr} text-slate-400`}>
                  {t("reports.listPlaceholder") || "سيتم عرض التقارير هنا"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
