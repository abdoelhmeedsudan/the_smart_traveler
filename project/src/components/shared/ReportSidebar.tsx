import {
  Check,
  CircleCheck,
  RotateCcw
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";
import { useTranslation } from "../../i18n";

export function ReportSidebar(): JSX.Element {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const t = useTranslation();
  
  return (
    <div className={cn(
      " min-h-100vh p-6 space-y-8",
      "transition-colors duration-200",
      isDark 
        ? "text-white bg-gradient-to-b from-slate-900 to-slate-900/40" 
        : "text-slate-900 bg-white"
    )} >
      
      {/* ===== Timeline Section ===== */}
      <div>
        <h3 className={cn(
          "text-sm mb-6",
          isDark ? "text-slate-400" : "text-slate-600"
        )}>{t("reportSidebar.timelineTitle")}</h3>

        <div className="relative">
          {/* Vertical Line */}
          <div className={cn(
            "absolute right-3.5 top-2 bottom-2 w-[2px]",
            isDark ? "bg-slate-700" : "bg-[#E2E8F0]/50"
          )}></div>

          <div className="space-y-8">

            {/* Step 1 - Completed */}
            <div className="relative flex items-start gap-4">
              <div className={cn(
                "z-10 flex items-center justify-center w-8 h-8 rounded-full text-white shadow-lg",
                isDark ? "bg-blue-600" : "bg-[#1E3A8A]"
              )}>
                <Check size={16} className="text-white" />
              </div>
              <div>
                <h4 className="font-medium">{t("reportSidebar.step1Title")}</h4>
                <p className="text-xs" style={{color: "#1E3A8A"}}>{t("reportSidebar.step1Completed")}</p>
              </div>
            </div>

            {/* Step 2 - Active */}
            <div className="relative flex items-start gap-4">
              <div className={cn(
                "z-10 flex items-center justify-center w-8 h-8 rounded-full  border border-blue-500",
                isDark ? "bg-blue-500/20 text-blue-400" : "bg-[#1E3A8A] text-blue-600"
              )}>
                <span className="text-white" > 2 </span>
              </div>
              <div>
                <h4 className="font-medium">{t("reportSidebar.step2Title")}</h4>
                <p className="text-xs text-blue-400">{t("reportSidebar.currentPhase")}</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-start gap-4 opacity-50">
              <div className={cn(
                "z-10 flex items-center justify-center w-8 h-8 rounded-full",
                isDark ? "bg-slate-700" : "bg-[#E2E8F0]"
              )}>
               <span className="text-slate-400" > 3 </span>
              </div>
              <div>
                <h4 className="font-medium">{t("reportSidebar.step3Title")}</h4>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex items-start gap-4 opacity-50">
              <div className={cn(
                "z-10 flex items-center justify-center w-8 h-8 rounded-full",
                isDark ? "bg-slate-700" : "bg-[#E2E8F0]"
              )}>
                <span className="text-slate-400" > 4 </span>
              </div>
              <div>
                <h4 className="font-medium">{t("reportSidebar.step4Title")}</h4>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ===== Templates Card ===== */}
      <div className={cn(
        "bg-gradient-to-br  backdrop-blur-md p-5 rounded-2xl border border-slate-700 shadow-xl",
        isDark ? "from-blue-900/40 to-slate-800/60" : "from-[#1E3A8A] to-[#3B82F6] text-white"
      )}>
        
        <div className="flex items-center gap-3">
            <img src={`/assets/images/icons/lamp${isDark ? "" : "-light"}.svg`} alt="Templates Icon" className="w-5 h-5" />
          
          <h4 className="font-semibold">{t("reportSidebar.tipsTitle")}</h4>
          
        </div>

        <p className={cn(
          "text-sm",
          isDark ? "text-slate-400 space-y-0 my-[15px]  leading-relaxed" : "text-white space-y-0 my-[15px]  leading-relaxed"
        )}>
          {t("reportSidebar.tipsDescription")}
        </p>

        <div className="flex flex-col gap-3">
          <button className={cn(
            "w-full flex items-center gap-2 transition p-3 rounded-xl text-sm",
            isDark ? "bg-slate-800 hover:bg-slate-700" : "bg-white/20 "
          )} >
            <CircleCheck size={16} style={{color: isDark ? "#1E3A8A" : "#fff"}} />
            <span>{t("reportSidebar.tip1")}</span>
            {/* <ArrowRight size={16} /> */}
          </button>

           <button className={cn(
            "w-full flex items-center gap-2 transition p-3 rounded-xl text-sm",
            isDark ? "bg-slate-800 hover:bg-slate-700" : "bg-white/20 "
          )} >   <CircleCheck size={16} style={{color: isDark ? "#1E3A8A" : "#fff"}} />
            <span>{t("reportSidebar.tip2")}</span>
            {/* <ArrowRight size={16} /> */}
          </button>
        </div>
      </div>

      {/* ===== AI Assistant Card ===== */}
      <div className={cn(
        "border  rounded-2xl p-5",
        isDark ? "bg-slate-800/50 border-slate-700" : "bg-white/20 border-slate-200"
      )}>
        
        <div className="flex flex-col gap-3 ">
          <h4 className="font-semibold flex items-center gap-2 text-slate-400">
                <img src="/assets/images/icons/robot.svg" alt="AI Assistant Icon" className="w-5 h-5" />
           
            {/* <Sparkles size={16} className="text-blue-400" /> */}
            {t("reportSidebar.aiPreview")}
          </h4>
          <div className="w-20 h-2 rounded-full" style={{backgroundColor: isDark ? "rgba(30, 58, 138, 0.4)" : "rgba(226, 232, 240, 0.4)"}}></div>
          {!isDark && (
            <>  
              <div className="w-50 h-2 rounded-full" style={{backgroundColor: "rgba(226, 232, 240, 0.4)"}}></div>
              <div className="w-25 h-2 rounded-full" style={{backgroundColor: "rgba(226, 232, 240, 0.4)"}}></div>
            </>
          )}

        </div>

        <div className={cn(
          "w-full mt-5  transition p-3 rounded-xl border-2  border-dotted text-xs flex flex-col items-center justify-center gap-2",
          isDark ? "bg-slate-900/50 border-slate-700" : "bg-[#E2E8F0] border-slate-300"
        )}>
          <RotateCcw size={16} style={{color: isDark ? "#1E3A8A" : "#E2E8F0"}} />
          <div className="text-slate-400 mt-3">
           {t("reportSidebar.analyzing")}
          </div>
        </div>
      </div>

    </div>
  );
}