import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { AppLayout } from "../../components/layout";
import { ReportSidebar } from "../../components/shared";
import { useTranslation } from "../../i18n";
import {
  Link2,
  ChevronDown,
  Sparkles,
  Globe,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { fontAr } from "../../lib/constants";
import { ToggleTheme } from "../../components/shared/toggle-theme";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";
import { createBriefing } from "../../lib/api";

export const CreateReport = (): JSX.Element => {
  const t = useTranslation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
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
  const [delegateName, setDelegateName] = useState("Your Name Here");
  const [delegateRole, setDelegateRole] = useState("Delegate / Attendee");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<any | null>(null);
  const [success, setSuccess] = useState(false);
  //date format
  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const sameMonth =
      startDate.getMonth() === endDate.getMonth() &&
      startDate.getFullYear() === endDate.getFullYear();

    const optionsMonthYear: Intl.DateTimeFormatOptions = {
      month: "long",
      year: "numeric",
    };

    if (sameMonth) {
      return `${startDate.getDate()}–${endDate.getDate()} ${startDate.toLocaleDateString(
        "en-US",
        optionsMonthYear,
      )}`;
    }

    // Different months
    return `${startDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
    })} – ${endDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}`;
  };
  // Auto-dismiss error after 10 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 10000); // 10 seconds
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Auto-dismiss success after 10 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 10000); // 10 seconds
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validate required fields
    if (!eventName || !country || !city || !startDate || !endDate) {
      setError(
        t("createReport.validationError") ||
          "Please fill in all required fields",
      );
      return;
    }

    setIsLoading(true);

    try {
      const dateRange = formatDateRange(startDate, endDate);

      const response = await createBriefing({
        conference_name: eventName,
        dates: dateRange,
        city,
        country,
        conference_url: eventLink,
        delegate_name: delegateName,
        delegate_role: delegateRole,
        special_focus: notes,
        agenda_speakers_url: "https://onegiantleap.com/speakers",
        speakers_url: "https://onegiantleap.com/speakers",
      });

      if (response.success) {
        setSuccess(true);
        // Reset form
        setEventName("");
        setReportLang("ar");
        setEventType("");
        setEventLink("");
        setCountry("");
        setCity("");
        setVenue("");
        setNotes("");
        setStartDate("");
        setEndDate("");
        setDelegateName("");
        setDelegateRole("");
        localStorage.setItem("selectedReport", JSON.stringify(response.data)); // Store the created report in localStorage
        
        // Redirect to reports after 2 seconds
        setTimeout(() => {
          navigate("/reports");
        }, 2000);
      } else {
        setError(response.error || "Failed to create briefing");
      }
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div
        className={cn(
          "flex border-b sm:flex-row sm:items-center justify-between px-[22px] py-[15px] gap-4",
          "transition-colors duration-200",
          isDark
            ? "border-slate-700 bg-app-gray-900"
            : "border-slate-200 bg-white",
        )}
      >
        <div className="flex gap-2">
          <p
            className={cn(
              `${fontAr} font-bold text-[14px]`,
              isDark ? "text-slate-500" : "text-slate-400",
            )}
          >
            {t("createReport.headerTitle")}
          </p>
          /
          <p
            className={cn(
              `${fontAr} text-[14px]`,
              isDark ? "text-white" : "text-slate-900",
            )}
          >
            {t("createReport.title")}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <ToggleTheme />

          <button
            type="button"
            className={cn(
              "w-[50px] h-[46px] flex justify-center items-center rounded-full transition-colors",
              isDark
                ? "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80"
                : "bg-white text-slate-600 hover:bg-slate-200",
            )}
            aria-label={t("dashboard.notifications")}
          >
            <Globe className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 min-w-0 min-h-0 overflow-hidden">
        {/* Main Content */}
        <div
          className={cn(
            "flex-1  mx-[150px] overflow-y-auto w-3/4 transition-colors duration-200",
            isDark ? "bg-app-gray-900" : "bg-transparent",
          )}
        >
          <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-2xl mx-auto w-full">
              <div className="flex flex-col items-center gap-3 mb-2">
                <img
                  src={`/assets/images/icons/new-report${isDark ? "" : "-light"}.svg`}
                  width={64}
                  height={64}
                  alt="Create Report Icon"
                />
                <h1
                  className={cn(
                    `${fontAr} font-bold text-[30px]`,
                    isDark ? "text-white" : "text-slate-900",
                  )}
                >
                  {t("createReport.title")}
                </h1>
                <p
                  className={cn(
                    `${fontAr} text-[16px] mb-6 md:mb-8`,
                    isDark ? "text-slate-500" : "text-slate-600",
                  )}
                >
                  {t("createReport.subtitle")}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Card
                className={cn(
                  "rounded-xl overflow-hidden transition-colors duration-200",
                  isDark
                    ? "bg-[#1e293bcc] border-[#ffffff14]"
                    : "bg-white border-slate-200",
                )}
              >
                <CardContent className="p-0 space-y-4">
                  <div
                    className={cn(
                      "flex items-center justify-between p-4 transition-colors duration-200",
                      isDark ? "bg-[#0F172A66]" : "bg-white",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={`/assets/images/icons/event-details${isDark ? "" : "-light"}.svg`}
                        alt=""
                      />
                      <h2
                        className={cn(
                          `${fontAr} font-bold text-lg text-base`,
                          isDark ? "text-white" : "text-slate-900",
                        )}
                      >
                        {t("dashboard.newsTitle")}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1">
                      <div
                        className={cn(
                          "p-1.5 text-[10px] border rounded-full transition-colors",
                          isDark
                            ? "text-blue-700 border-blue-700 bg-blue-900/10 hover:text-slate-200"
                            : "border-0  bg-[#F1F5F9] text-[#64748B]",
                        )}
                      >
                        خطوة 1
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 mt-0 p-6">
                    <h2
                      className={cn(
                        `${fontAr} font-semibold text-base`,
                        isDark ? "text-white" : "text-slate-900",
                      )}
                    >
                      {t("createReport.eventDetails")}
                    </h2>
                    <div>
                      <label
                        htmlFor="event-name"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.eventName")}
                        <span className="text-red-500 ms-2">*</span>
                      </label>
                      <Input
                        required
                        id="event-name"
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        placeholder={t("createReport.eventNamePlaceholder")}
                        className={cn(
                          "h-11 transition-colors rounded-lg ",
                          isDark
                            ? "bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500"
                            : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                        )}
                      />
                    </div>
                    <div className="grid  gap-4">
                      {/* <div>
                        <label
                          htmlFor="report-lang"
                          className={cn(
                            `block text-xs mb-1.5 font-bold ${fontAr}`,
                            isDark ? "text-slate-400" : "text-slate-600",
                          )}
                        >
                          {t("createReport.reportLang")}
                          <span className="text-red-500 ms-2">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="report-lang"
                            value={reportLang}
                            onChange={(e) => setReportLang(e.target.value)}
                            className={cn(
                              "w-full h-11 rounded-lg border px-3 pr-8 appearance-none cursor-pointer text-sm focus:outline-none focus:ring-1 transition-colors",
                              isDark
                                ? "border-[#334155] bg-[#0f172a] text-slate-200 focus:ring-blue-500"
                                : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                            )}
                          >
                            <option value="ar">(العربية) Arabic</option>
                            <option value="en">(English) الإنجليزية</option>
                          </select>
                          <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        </div>
                      </div> */}
                      <div>
                        <label
                          htmlFor="event-type"
                          className={cn(
                            `block text-xs mb-1.5 font-bold ${fontAr}`,
                            isDark ? "text-slate-400" : "text-slate-600",
                          )}
                        >
                          {t("createReport.eventType")}
                        </label>
                        <div className="relative">
                          <select
                            id="event-type"
                            value={eventType}
                            onChange={(e) => setEventType(e.target.value)}
                            className={cn(
                              "w-full h-11 rounded-lg border px-3 pr-8 appearance-none cursor-pointer text-sm focus:outline-none focus:ring-1 transition-colors",
                              isDark
                                ? "border-[#334155] bg-[#0f172a] text-slate-200 focus:ring-blue-500"
                                : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                            )}
                          >
                            <option value="">
                              {t("createReport.eventTypePlaceholder")}
                            </option>
                            <option value="conference">
                              {t("createReport.conference")}
                            </option>
                            <option value="summit">
                              {t("createReport.summit")}
                            </option>
                            <option value="workshop">
                              {t("createReport.workshop")}
                            </option>
                            <option value="meeting">
                              {t("createReport.meeting")}
                            </option>
                          </select>
                          <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="event-link"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.eventLink")}
                      </label>
                      <div className="relative">
                        <Input
                          id="event-link"
                          value={eventLink}
                          onChange={(e) => setEventLink(e.target.value)}
                          placeholder={t("createReport.eventLinkPlaceholder")}
                          className={cn(
                            "pl-9 h-11 transition-colors rounded-lg px-8",
                            isDark
                              ? "bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500"
                              : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                          )}
                        />
                        <Link2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                className={cn(
                  "rounded-xl overflow-hidden transition-colors duration-200",
                  isDark
                    ? "bg-[#1e293bcc] border-[#ffffff14]"
                    : "bg-white border-slate-200",
                )}
              >
                <CardContent className="p-0">
                  <div
                    className={cn(
                      "flex items-center justify-between p-4 transition-colors duration-200",
                      isDark ? "bg-[#0F172A66]" : "bg-white",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={`/assets/images/icons/loc${isDark ? "" : "-light"}.svg`}
                        alt=""
                      />
                      <h2
                        className={cn(
                          `${fontAr} font-semibold text-base`,
                          isDark ? "text-white" : "text-slate-900",
                        )}
                      >
                        {t("createReport.location")}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1">
                      <div
                        className={cn(
                          "p-1.5 text-[10px] border rounded-full transition-colors",
                          isDark
                            ? "text-blue-700 border-blue-700 bg-blue-900/10 hover:text-slate-200"
                            : "border-0  bg-[#F1F5F9] text-[#64748B]",
                        )}
                      >
                        خطوة 2
                      </div>
                    </div>
                  </div>
                  {/* <div className="flex flex-col gap-3 mt-0 p-6"></div> */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6">
                    <div>
                      <label
                        htmlFor="country"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.country")}
                        <span className="text-red-500 ms-2">*</span>
                      </label>
                      <Input
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={t("createReport.countryPlaceholder")}
                        className={cn(
                          "h-11 transition-colors rounded-lg",
                          isDark
                            ? "bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500"
                            : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                        )}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="city"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.city")}
                        <span className="text-red-500 ms-2">*</span>
                      </label>
                      <Input
                        id="city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={t("createReport.cityPlaceholder")}
                        className={cn(
                          "h-11 transition-colors rounded-lg",
                          isDark
                            ? "bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500"
                            : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                        )}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="venue"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.venue")}
                      </label>
                      <Input
                        id="venue"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        placeholder={t("createReport.venuePlaceholder")}
                        className={cn(
                          "h-11 transition-colors rounded-lg",
                          isDark
                            ? "bg-[#0f172a] border-[#334155] text-slate-200 placeholder:text-slate-500"
                            : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="grid grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card
                  className={cn(
                    "rounded-xl overflow-hidden transition-colors duration-200",
                    isDark
                      ? "bg-[#1e293bcc] border-[#ffffff14]"
                      : "bg-white border-slate-200",
                  )}
                >
                  <CardContent className="p-0">
                    <div
                      className={cn(
                        "flex items-center justify-between p-4 transition-colors duration-200",
                        isDark ? "bg-[#0F172A66]" : "bg-white",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`/assets/images/icons/calendar${isDark ? "" : "-light"}.svg`}
                          alt=""
                        />
                        <h2
                          className={cn(
                            `${fontAr} font-semibold text-base`,
                            isDark ? "text-white" : "text-slate-900",
                          )}
                        >
                          {t("createReport.dates")}
                        </h2>
                      </div>
                      <div className="flex items-center gap-1">
                        <div
                          className={cn(
                            "p-1.5 text-[10px] border rounded-full transition-colors",
                            isDark
                              ? "text-blue-700 border-blue-700 bg-blue-900/10 hover:text-slate-200"
                              : "border-0  bg-[#F1F5F9] text-[#64748B]",
                          )}
                        >
                          خطوة 3
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 p-6">
                      <div>
                        <label
                          htmlFor="start-date"
                          className={cn(
                            `block text-xs mb-1.5 font-bold ${fontAr}`,
                            isDark ? "text-slate-400" : "text-slate-600",
                          )}
                        >
                          {t("createReport.startDate")}
                          <span className="text-red-500 ms-2">*</span>
                        </label>
                        <Input
                          id="start-date"
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className={cn(
                            "justify-end h-11 transition-colors rounded-lg",
                            isDark
                              ? "bg-[#0f172a] border-[#334155] text-slate-200"
                              : "bg-[#F1F5F9] border-slate-300 text-slate-900",
                          )}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="end-date"
                          className={cn(
                            `block text-xs mb-1.5 font-bold ${fontAr}`,
                            isDark ? "text-slate-400" : "text-slate-600",
                          )}
                        >
                          {t("createReport.endDate")}
                          <span className="text-red-500 ms-2">*</span>
                        </label>
                        <Input
                          id="end-date"
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className={cn(
                            "justify-end h-11 transition-colors rounded-lg",
                            isDark
                              ? "bg-[#0f172a] border-[#334155] text-slate-200"
                              : "bg-[#F1F5F9] border-slate-300 text-slate-900",
                          )}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className={cn(
                    "rounded-xl overflow-hidden transition-colors duration-200",
                    isDark
                      ? "bg-[#1e293bcc] border-[#ffffff14]"
                      : "bg-white border-slate-200",
                  )}
                >
                  <CardContent className="p-0">
                    <div
                      className={cn(
                        "flex items-center justify-between p-4 transition-colors duration-200",
                        isDark ? "bg-[#0F172A66]" : "bg-white",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`/assets/images/icons/chat${isDark ? "" : "-light"}.svg`}
                          alt=""
                        />
                        <h2
                          className={cn(
                            `${fontAr} font-semibold text-base`,
                            isDark ? "text-white" : "text-slate-900",
                          )}
                        >
                          {t("createReport.notesLabel")}
                        </h2>
                      </div>
                      <div className="flex items-center gap-1">
                        <div
                          className={cn(
                            "p-1.5 text-[10px] border rounded-full transition-colors",
                            isDark
                              ? "text-blue-700 border-blue-700 bg-blue-900/10 hover:text-slate-200"
                              : "border-0  bg-[#F1F5F9] text-[#64748B]",
                          )}
                        >
                          خطوة 4
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <label
                        htmlFor="notes"
                        className={cn(
                          `block text-xs mb-1.5 font-bold ${fontAr}`,
                          isDark ? "text-slate-400" : "text-slate-600",
                        )}
                      >
                        {t("createReport.notesLabel")}
                      </label>
                      <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t("createReport.notesPlaceholder")}
                        rows={4}
                        className={cn(
                          "w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y transition-colors",
                          isDark
                            ? "border-[#334155] bg-[#0f172a] text-slate-200 placeholder:text-slate-500"
                            : "bg-[#F1F5F9] border-slate-300 text-slate-900 placeholder:text-slate-400",
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  to="/reports"
                  className={cn(
                    `${fontAr} min-w-[50px] text-sm transition-colors`,
                    isDark
                      ? "text-slate-400 hover:text-slate-200"
                      : "text-slate-600 hover:text-slate-900",
                  )}
                >
                  {t("createReport.cancel")}
                </Link>
                <Button
                  type="submit"
                  disabled={isLoading || success}
                  className={cn(
                    "text-white px-6 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                    isDark
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-[#1E3A8A] hover:bg-[#1E3A8A]/90",
                  )}
                >
                  {isLoading ? (
                    <>
                      <span className="inline-block animate-spin mr-2">⏳</span>
                      {t("createReport.submitting") || "Submitting..."}
                    </>
                  ) : (
                    <>
                      {t("createReport.submit")}
                      <Sparkles className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
              {/* Success Message */}
              {success && (
                <div
                  className={cn(
                    "mb-6 p-4 rounded-lg flex items-start gap-3 border",
                    "bg-emerald-500/10 border-emerald-500/30",
                  )}
                >
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {t("createReport.successMessage") ||
                        "Briefing created successfully! Redirecting..."}
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div
                  className={cn(
                    "mb-6 p-4 rounded-lg flex items-start gap-3 border",
                    "bg-red-500/10 border-red-500/30",
                  )}
                >
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-600 dark:text-red-400">
                      {t("createReport.errorMessage") || "Error"}
                    </p>
                    <p
                      className={cn(
                        "text-sm mt-1",
                        isDark ? "text-red-300" : "text-red-700",
                      )}
                    >
                      {error}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div
          className={cn(
            "hidden lg:block w-1/4 min-w-0 border-r",
            isDark ? "border-slate-700/50" : "border-slate-200",
          )}
        >
          <ReportSidebar />
        </div>
      </div>
    </AppLayout>
  );
};
