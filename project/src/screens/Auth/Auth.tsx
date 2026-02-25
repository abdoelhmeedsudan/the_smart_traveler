import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useTranslation } from "../../i18n";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sun,
  Moon,
} from "lucide-react";
import { fontAr } from "../../lib/constants";

const featureCards = [
  { value: "24/7", labelKey: "auth.realTimeAnalysis" as const },
  { value: "500+", labelKey: "auth.globalDestinations" as const },
  { value: "10M+", labelKey: "auth.dataPoints" as const },
];

export const Auth = (): JSX.Element => {
  const t = useTranslation();
  const { dir } = useLanguage();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#111827]" style={{ direction: dir }}>
      <div className="flex flex-col w-full lg:max-w-[480px] shrink-0 bg-[#0f172a] px-6 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 justify-center">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br from-violet-500 to-blue-600 shadow-lg">
            <span className="text-white font-bold text-xl">V</span>
          </div>
          <div>
            <h1 className={`${fontAr} font-bold text-white text-xl sm:text-2xl leading-tight`}>
              {t("auth.appTitle")}
            </h1>
          </div>
        </div>
        <p className={`${fontAr} text-slate-400 text-sm mb-8`}>
          {t("auth.subtitle")}
        </p>

        <div className="flex gap-2 mb-6">
          <Button
            type="button"
            onClick={() => setMode("signup")}
            className={`flex-1 ${fontAr} ${mode === "signup" ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-transparent border border-slate-600 text-slate-400 hover:bg-slate-800/50"}`}
          >
            {t("auth.signUp")}
          </Button>
          <Button
            type="button"
            onClick={() => setMode("login")}
            variant="outline"
            className={`flex-1 ${fontAr} ${mode === "login" ? "bg-blue-600 hover:bg-blue-700 text-white border-0" : "border-slate-600 text-slate-500 hover:bg-slate-800/50"}`}
          >
            {t("auth.login")}
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          className={`w-full mb-6 border-slate-600 text-slate-200 hover:bg-slate-800/50 ${fontAr} h-11`}
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden>
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {t("auth.continueWithGoogle")}
        </Button>

        <div className="relative flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-slate-600" />
          <span className={`${fontAr} text-slate-500 text-sm`}>{t("auth.orContinueWithEmail")}</span>
          <div className="flex-1 h-px bg-slate-600" />
        </div>

        <form className="space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="full-name" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("auth.fullName")}</label>
              <div className="relative">
                <Input id="full-name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={t("auth.fullNamePlaceholder")} className="bg-[#111827] border-[#334155] text-slate-200 placeholder:text-slate-500 pl-10 h-11" />
                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("auth.email")}</label>
            <div className="relative">
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("auth.emailPlaceholder")} className="bg-[#111827] border-[#334155] text-slate-200 placeholder:text-slate-500 pl-10 h-11" />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div>
            <label htmlFor="password" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("auth.password")}</label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("auth.passwordPlaceholder")} className="bg-[#111827] border-[#334155] text-slate-200 placeholder:text-slate-500 pl-10 pr-10 h-11" />
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label htmlFor="confirm-password" className={`block text-slate-400 text-xs mb-1.5 ${fontAr}`}>{t("auth.confirmPassword")}</label>
              <div className="relative">
                <Input id="confirm-password" type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder={t("auth.passwordPlaceholder")} className="bg-[#111827] border-[#334155] text-slate-200 placeholder:text-slate-500 pl-10 pr-10 h-11" />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" aria-label={showConfirmPassword ? t("auth.hide") : t("auth.show")}>
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === "signup" && (
            <label className="flex items-start gap-3 cursor-pointer group">
              <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-1 w-4 h-4 rounded border-slate-600 bg-[#111827] text-blue-600 focus:ring-blue-500 focus:ring-offset-0" />
              <span className={`${fontAr} text-slate-400 text-sm group-hover:text-slate-300`}>{t("auth.agreeTerms")}</span>
            </label>
          )}

          <Button type="submit" className={`w-full h-11 bg-blue-600 hover:bg-blue-700 text-white ${fontAr} mt-2`}>
            {mode === "signup" ? t("auth.createAccount") : t("auth.login")}
          </Button>
        </form>

        <p className={`mt-6 text-center ${fontAr} text-slate-400 text-sm`}>
          {mode === "signup" ? (
            <> {t("auth.haveAccount")} <button type="button" onClick={() => setMode("login")} className="text-blue-400 hover:text-blue-300 underline underline-offset-2">{t("auth.loginHere")}</button> </>
          ) : (
            <> {t("auth.noAccount")} <button type="button" onClick={() => setMode("signup")} className="text-blue-400 hover:text-blue-300 underline underline-offset-2">{t("auth.signUp")}</button> </>
          )}
        </p>
      </div>

      <div className="flex-1 relative min-h-[50vh] lg:min-h-screen bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80)" }} aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/95 via-[#111827]/70 to-[#111827]/40" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 md:p-12">
          <div />
          <div className="max-w-lg">
            <h2 className={`${fontAr} font-bold text-white text-2xl sm:text-3xl leading-tight mb-4`}>
              {t("auth.promoTitle")} <span className="text-blue-300">{t("auth.promoTitleHighlight")}</span> {t("auth.promoTitleSuffix")}
            </h2>
            <p className={`${fontAr} text-white/90 text-sm sm:text-base leading-relaxed`}>{t("auth.promoDesc")}</p>
          </div>
          <div className="flex gap-3 sm:gap-4 flex-wrap">
            {featureCards.map((card) => (
              <div key={card.labelKey} className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
                <p className={`${fontAr} font-bold text-white text-xl`}>{card.value}</p>
                <p className={`${fontAr} text-slate-200 text-sm mt-0.5`}>{t(card.labelKey)}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={() => setDarkMode(!darkMode)} className="p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors" aria-label={darkMode ? t("auth.lightMode") : t("auth.darkMode")}>
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
