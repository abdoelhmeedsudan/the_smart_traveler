import { Link } from "react-router-dom";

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
  RefreshCw,
  MoreHorizontal,
  Pill,
  Building2,
  FileCheck,
  AlertTriangle,
  Download,
  History,
  ArrowLeft
} from "lucide-react";
import { fontAr } from "../../lib/constants";
import { ToggleTheme } from "../../components/shared/toggle-theme";

const metrics = [
  {
    labelKey: "dashboard.totalReports",
    value: "24",
    iconBgColor: "bg-[#3B82F6]/20",
    icon: FileCheck,
    color: "text-white",
    iconUrl: "/assets/images/icons/total-reps.svg",
  },
  {
    labelKey: "dashboard.readyReports",
    value: "18",
    iconBgColor: "bg-emerald-800/20",
    icon: FileCheck,
    color: "text-emerald-500",
    iconUrl: "/assets/images/icons/verify.svg",
  },
  {
    labelKey: "dashboard.drafts",
    value: "6",
    iconBgColor: "bg-amber-800/20",
    icon: FileText,
    color: "text-amber-500",
    iconUrl: "/assets/images/icons/draft.svg",
  },
];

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
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 md:p-8 space-y-6 md:space-y-8 overflow-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1
              className={`${fontAr} font-bold text-white text-weight-700 text-[30px] md:text-xl`}
            >
              {t("dashboard.title")}
            </h1>
            <p className={`${fontAr} text-slate-500 text-[14px] mt-[8px]`}>
              {t("dashboard.subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <ToggleTheme />
            <Link to="/reports/new">
              <Button className="inline-flex rounded-[20px] items-center h-[54px] gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm">
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span className={fontAr}>{t("dashboard.newReport")}</span>
              </Button>
            </Link>
            <button
              type="button"
              className="w-[50px] h-[46px] flex justify-center  items-center rounded-full bg-slate-800/80"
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

        <Card className="overflow-hidden bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
          <CardContent className="p-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b border-[#ffffff14]">
              <div className="flex items-center gap-2">
                {/* <Globe className="w-5 h-5 text-slate-400 shrink-0" /> */}
                <img src="/assets/images/icons/world.png" />
                <h2 className={`${fontAr} font-semibold text-white text-base`}>
                  {t("dashboard.mapTitle")}
                </h2>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-red-500" />{" "}
                  {t("dashboard.high")}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />{" "}
                  {t("dashboard.medium")}
                </span>
                <span
                  className="flex items-center gap-1.5 text-xs text-slate-400
                +6666"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />{" "}
                  {t("dashboard.low")}
                </span>
              </div>
            </div>
            <div className="relative h-[540px] md:h-[520px] bg-[#0F172ACC] flex items-center justify-center">
              <div className="absolute top-4 left-4 flex flex-col gap-1">
                <button
                  type="button"
                  className="w-8 h-8 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700"
                >
                  +
                </button>
                <button
                  type="button"
                  className="w-8 h-8 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700"
                >
                  −
                </button>
              </div>
              <div className="bg-[url('/assets/images/pictures/bg-map.png')]  w-full h-full bg-cover bg-center absolute inset-0 opacity-20"></div>

              <div className="absolute bottom-4 items-center backdrop-blur-sm left-4 right-4 justify-between flex flex-wrap gap-2 p-4 bg-[#172033B2] rounded-[16px]">
                <p className="px-4 flex gap-3 items-center text-white text-sm">
                  <img src="assets/images/icons/fly.svg" alt="" />
                  {t("dashboard.upcomingDestinations")}
                </p>
                <div className="flex gap-3">
                  {mapDates.map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm hover:bg-slate-700 [direction:rtl]"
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
           <Card className="bg-[#172033]  rounded-xl backdrop-blur">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 bg-[#0F172A66] ">
                <div className="flex items-center gap-3">
                  <img src="/assets/images/icons/verify-search.svg" alt="" />
                <h2 className={`${fontAr} font-bold text-lg text-white text-base`}>
                  {t("dashboard.whoAlerts")}
                </h2>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="p-1.5 text-slate-400 hover:text-slate-200 rounded"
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
                          <span className="text-slate-400 text-[10px]">قبل ساعتين</span>
                      </div>
                      <p
                        className={`${fontAr} text-slate-200 text-sm my-[8px] [direction:rtl] leading-relaxed`}
                      >
                        {a.title}
                      </p>
                      <p
                        className={`${fontAr} text-slate-500 text-xs mt-1 [direction:rtl]`}
                      >
                        {a.desc}
                      </p>
                      <div >
                        {a.cuntories.map((c) => (
                          <span key={c} className="inline-block px-3 py-1.5 my-[17px] text-xs text-slate-400 bg-slate-800 rounded-full mr-1">
                            {c}
                          </span>
                        ))}
                      </div>
                     {index !== whoAlerts.length - 1 && <hr  />}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-[#0F172A66]">
                <Button
                  
                  className="w-full bg-transparent font-bold text-blue-600 hover:bg-transparent"
                >
                  <span className={`${fontAr} text-sm`}>
                    {t("dashboard.viewAllAlerts")}
                  </span>
                  {/* <ExternalLink className="w-4 h-4 mr-2 shrink-0" /> */}
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[#172033]  rounded-xl backdrop-blur">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 bg-[#0F172A66]">
                <div className="flex items-center gap-3">
                  <img src="/assets/images/icons/verify-plus.svg" alt="" />
                  <h2
                    className={`${fontAr} font-bold text-lg text-white text-base`}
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
                    className="p-1.5 text-slate-400 hover:text-slate-200 rounded"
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
                    <div className=" min-w-[62px] max-h-[62px] rounded-xl bg-white flex items-center justify-center text-slate-400 shrink-0">
                      <img src={n.img} alt={n.title} className="min-w-[62px] max-h-[62px] rounded-xl" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className={`${fontAr} ${colors.text} rounded-full border ${colors.border} ${colors.bg} px-3 py-1 text-xs font-medium`}>{n.source}</span>
                           <p
                        className={`${fontAr} text-slate-500 text-xs [direction:rtl]`}
                      >
                        {n.time}
                      </p>
                      </div>
                      <p
                        className={`${fontAr} text-slate-200 text-sm [direction:rtl] leading-relaxed mt-2`}
                      >
                        {n.title}
                      </p>
                      <span className="text-slate-400 text-xs">{n.description}</span>
                    </div>
                  </div>
                );
                })}
              </div>
          <div className="p-4 absolute bottom-0 left-0 right-0 bg-[#0F172A66]">
                <Button
                  
                  className="w-full bg-transparent font-bold text-blue-600 hover:bg-transparent"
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

        <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
          <CardContent className="p-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border-b border-[#ffffff14]">
              <h2 className={`${fontAr} font-bold text-lg text-white text-base`}>
                {t("dashboard.latestReports")}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-500 hover:text-slate-200 justify-start sm:justify-end"
              >
                {t("dashboard.viewAll")}
                <ArrowLeft className="w-4 h-4 ms-1" />
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px]">
                <thead>
                  <tr className="border-b border-[#ffffff14]">
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">
                      {t("dashboard.destination")}
                    </th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">
                      {t("dashboard.date")}
                    </th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">
                      {t("dashboard.status")}
                    </th>
                    <th className="text-right py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm font-medium">
                      {t("dashboard.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {latestReports.map((r) => (
                    <tr
                      key={r.destination}
                      className="border-b border-[#ffffff0a] hover:bg-[#ffffff05]"
                    >
                      <td className="py-3 px-2 md:px-4 flex items-center gap-3 text-slate-200 text-xs md:text-sm">
                        <img src="assets/images/icons/pdf.svg" alt="" />
                        {r.destination}
                      </td>
                      <td className="py-3 px-2 md:px-4 text-slate-400 text-xs md:text-sm">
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
                            className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            className="p-2 text-slate-400 hover:text-slate-200 rounded-lg"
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
