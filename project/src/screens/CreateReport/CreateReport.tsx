import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { AppLayout } from "../../components/layout";
import { useTranslation } from "../../i18n";
import { BarChart2, Link2, ChevronDown } from "lucide-react";
import { fontAr } from "../../lib/constants";

export const CreateReport = (): JSX.Element => {
  const t = useTranslation();
  const [eventName, setEventName] = useState("");
  const [reportLang, setReportLang] = useState("ar");
  const [eventType, setEventType] = useState("");
  const [eventLink, setEventLink] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [venue, setVenue] = useState("");
  const [notes, setNotes] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <AppLayout>
      <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-3 mb-2">
              <BarChart2 className="w-7 h-7 md:w-8 md:h-8 text-blue-400 shrink-0" />
              <h1 className={`${fontAr} font-bold text-white text-xl md:text-2xl`}>
                {t("createReport.title")}
              </h1>
            </div>
            <p className={`${fontAr} text-slate-400 text-sm mb-6 md:mb-8`}>
              {t("createReport.subtitle")}
            </p>

            <div className="space-y-6">
              <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl overflow-hidden">
                <CardContent className="p-4 md:p-5 space-y-4">
                  <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("createReport.eventDetails")}</h2>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="event-name" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.eventName")}</label>
                      <Input id="event-name" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder={t("createReport.eventNamePlaceholder")} className="bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500 h-11" />
                    </div>
                    <div>
                      <label htmlFor="report-lang" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.reportLang")}</label>
                      <div className="relative">
                        <select id="report-lang" value={reportLang} onChange={(e) => setReportLang(e.target.value)} className="w-full h-9 rounded-md border border-[#334155] bg-[#0f172a] text-slate-200 px-3 pr-8 appearance-none cursor-pointer text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                          <option value="ar">(العربية) Arabic</option>
                          <option value="en">(English) الإنجليزية</option>
                        </select>
                        <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="event-type" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.eventType")}</label>
                      <div className="relative">
                        <select id="event-type" value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full h-9 rounded-md border border-[#334155] bg-[#0f172a] text-slate-200 px-3 pr-8 appearance-none cursor-pointer text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                          <option value="">{t("createReport.eventTypePlaceholder")}</option>
                          <option value="conference">{t("createReport.conference")}</option>
                          <option value="summit">{t("createReport.summit")}</option>
                          <option value="workshop">{t("createReport.workshop")}</option>
                          <option value="meeting">{t("createReport.meeting")}</option>
                        </select>
                        <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="event-link" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.eventLink")}</label>
                      <div className="relative">
                        <Input id="event-link" value={eventLink} onChange={(e) => setEventLink(e.target.value)} placeholder={t("createReport.eventLinkPlaceholder")} className="bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500 pl-9 h-11" />
                        <Link2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl overflow-hidden">
                <CardContent className="p-4 md:p-5 space-y-4">
                  <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("createReport.location")}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="country" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.country")}</label>
                      <Input id="country" value={country} onChange={(e) => setCountry(e.target.value)} placeholder={t("createReport.countryPlaceholder")} className="bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500 h-11" />
                    </div>
                    <div>
                      <label htmlFor="city" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.city")}</label>
                      <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("createReport.cityPlaceholder")} className="bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500 h-11" />
                    </div>
                    <div>
                      <label htmlFor="venue" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.venue")}</label>
                      <Input id="venue" value={venue} onChange={(e) => setVenue(e.target.value)} placeholder={t("createReport.venuePlaceholder")} className="bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500 h-11" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl overflow-hidden">
                <CardContent className="p-4 md:p-5 space-y-4">
                  <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("createReport.context")}</h2>
                  <div>
                    <label htmlFor="notes" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.notesLabel")}</label>
                    <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t("createReport.notesPlaceholder")} rows={4} className="w-full rounded-md border border-[#334155] bg-[#0f172a] text-slate-200 placeholder:text-slate-500 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111827b2] border-[#ffffff14] rounded-xl overflow-hidden">
                <CardContent className="p-4 md:p-5 space-y-4">
                  <h2 className={`${fontAr} font-semibold text-white text-base`}>{t("createReport.dates")}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="start-date" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.startDate")}</label>
                      <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="bg-[#0f172a] border-[#334155] text-slate-200 h-11" />
                    </div>
                    <div>
                      <label htmlFor="end-date" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("createReport.endDate")}</label>
                      <Input id="end-date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="bg-[#0f172a] border-[#334155] text-slate-200 h-11" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">
                  {t("createReport.submit")}
                </Button>
                <Link to="/reports" className={`${fontAr} text-slate-400 hover:text-slate-200 text-sm`}>
                  {t("createReport.cancel")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
