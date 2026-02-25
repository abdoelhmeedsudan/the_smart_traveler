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
      <div className="flex-1 relative min-h-[50vh] lg:min-h-screen bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/images/pictures/bg-login.png')", backgroundSize: "100%", backgroundPositionY: "bottom", backgroundColor: "gradient(#440 , #109)" }} aria-hidden />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B5286]/95 via-[#2B5286]/60 to-[#2B5286]/0 pointer-events-none" />
        <div>
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 md:p-12">
        <div />
        <div className="max-w-lg">
          <h2 className={`${fontAr} font-bold text-white text-2xl sm:text-3xl leading-tight mb-4`}>
            {t("auth.promoTitle")} <span className="text-blue-300">{t("auth.promoTitleHighlight")}</span> {t("auth.promoTitleSuffix")}
          </h2>
          <p className={`${fontAr} text-white/90 text-sm sm:text-base leading-relaxed`}>{t("auth.promoDesc")}</p>
        </div>
        <div className="flex justify-around sm:gap-4 flex-wrap">
          {featureCards.map((card) => (
            <div key={card.labelKey} className="ps-12 pt-6 flex flex-col justify-center w-[320px] h-[120px] py-4  rounded-[24px] bg-white/10 border border-white/10 backdrop-blur-sm">
          <p className={`${fontAr} font-bold text-white text-xl`}>{card.value}</p>
          <p className={`${fontAr} text-slate-200 text-sm mt-0.5`}>{t(card.labelKey)}</p>
            </div>
          ))}
        </div>
          </div>
          <div className="flex justify-end">
        <button type="button" onClick={() => setDarkMode(!darkMode)} className="p-2.5 rounded-[16px] text-slate-300 hover:text-white hover:bg-white/10 transition-colors" aria-label={darkMode ? t("auth.lightMode") : t("auth.darkMode")}>
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full lg:max-w-[768px] shrink-0 bg-[#0f172a]  px-[160px] py-8 sm:py-10 lg:py-12 justify-center">
        <div className="flex flex-col content-center items-center gap-3 mt-[100px] mb-[28px]">
            <img
              src="/assets/images/main-logo.png"
              alt="Logo"
              width="62"
              height="78"
            />
          <div>
            <h1 className={`${fontAr} font-bold text-white  text-xl sm:text-2xl leading-tight`}>
              {t("auth.appTitle")}
            </h1>
          </div>
        </div>
        <p className={`${fontAr} text-center text-slate-400 text-sm mb-[9px]`}>
          {t("auth.subtitle")}
        </p>

        <div className="flex gap-2 mb-6 border rounded-[16px] border-slate-800 bg-[#172133] p-[4px]">
          <Button
            type="button"
            onClick={() => setMode("signup")}
            className={`flex-1 ${fontAr} ${mode === "signup" ? "rounded-[10px] bg-blue-600 hover:bg-blue-700 text-white" : "bg-transparent  text-slate-400 hover:bg-slate-800/50"}`}
          >
            {t("auth.signUp")}
          </Button>
          <Button
            type="button"
            onClick={() => setMode("login")}
            variant="ghost"
            className={`flex-1 ${fontAr} ${mode === "login" ? "bg-blue-600 hover:bg-blue-700 text-white " : " text-slate-500 hover:bg-slate-800/50"}`}
          >
            {t("auth.login")}
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          className={`w-full rounded-[16px] mb-6 bg-[#172133] border-slate-700 text-slate-200 hover:bg-slate-800/50 ${fontAr} h-11`}
        >
           <img
              src="/assets/images/icons/google.png"
              alt="Logo"
              width="20"
              height="20s"
            />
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
              <label htmlFor="full-name" className={`block text-white text-xs mb-[6px] ${fontAr}`}>{t("auth.fullName")}</label>
              <div className="relative">
                <Input id="full-name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={t("auth.fullNamePlaceholder")} className="px-10 bg-[#172133] border-[#334155] text-slate-200  placeholder:text-slate-500 pl-10 h-11" />
                <User className="absolute right-3  top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className={`block text-white text-xs mb-[6px] ${fontAr}`}>{t("auth.email")}</label>
            <div className="relative">
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("auth.emailPlaceholder")} className="bg-[#172133] border-[#334155] text-slate-200 placeholder:text-slate-500 px-10 h-11" />
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div>
            <label htmlFor="password" className={`block text-white text-xs mb-[6px] ${fontAr}`}>{t("auth.password")}</label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("auth.passwordPlaceholder")} className="bg-[#172133] border-[#334155] text-slate-200 placeholder:text-slate-500 px-10 h-11" />
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === "signup" && (
            <div>
              <label htmlFor="confirm-password" className={`block text-white text-xs mb-[6px] ${fontAr}`}>{t("auth.confirmPassword")}</label>
              <div className="relative">
                <Input id="confirm-password" type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder={t("auth.passwordPlaceholder")} className="bg-[#172133] border-[#334155] text-slate-200 placeholder:text-slate-500 px-10  h-11" />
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
              {/* <span className={`${fontAr} text-slate-400 text-sm group-hover:text-slate-300`}>{t("auth.agreeTerms")}</span>
              <span className={`${fontAr} text-slate-400 text-sm group-hover:text-slate-300`}>{t("auth.agreeTerms")}</span> */}
            </label>
          )}

          <Button type="submit" className={`w-full rounded-[16px] h-11 bg-blue-600 hover:bg-blue-700 text-white ${fontAr} mt-2`}>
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

     
    </div>
  );
};
