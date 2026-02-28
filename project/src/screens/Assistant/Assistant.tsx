import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { AppLayoutAssistant } from "../../components/layout";
import { useTranslation } from "../../i18n";
import {  Send, Paperclip, Mic  } from "lucide-react";
import { fontAr } from "../../lib/constants";
import { ToggleTheme } from "../../components/shared/toggle-theme";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTED = [
  { questionKey: "assistant.q1", responseKey: "assistant.responseIntro" },
  { questionKey: "assistant.q2", responseKey: "assistant.responseReports" },
  { questionKey: "assistant.q3", responseKey: "assistant.responseAi" },
  { questionKey: "assistant.q4", responseKey: "assistant.responseInfo" },
] as const;

function getResponseKey(userContent: string): string {
  const lower = userContent.toLowerCase();
  if (lower.includes("get started") || lower.includes("travel planning")) return "assistant.responseIntro";
  if (lower.includes("kind of reports") || lower.includes("types of reports")) return "assistant.responseReports";
  if (lower.includes("ai assistance") || lower.includes("assistance features")) return "assistant.responseAi";
  if (lower.includes("information") || lower.includes("included")) return "assistant.responseInfo";
  return "assistant.responseDefault";
}

export const Assistant = (): JSX.Element => {
  const t = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");

  const sendMessage = (content: string, responseKey?: string) => {
    if (!content.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: content.trim() }]);
    setInputValue("");
    const key = responseKey ?? getResponseKey(content);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: t(key) }]);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <AppLayoutAssistant>
      <div className={cn(
        "py-4 ms-[32px] me-[64px] flex flex-col sm:flex-row border-b sm:items-center justify-between gap-4 transition-colors duration-200",
        isDark ? "border-slate-800" : "border-slate-200"
      )}>
          <div className="flex gap-2">
            <img src={`/assets/images/icons/assistant${isDark ? "" : "-light"}.svg`} alt="" />
            <h1 className={cn(
              `${fontAr} font-bold text-weight-700 text-[30px] md:text-xl`,
              isDark ? "text-white" : "text-slate-900"
            )}>
              {t("assistant.title")}
            </h1>
          <span className={cn(
            "mx-4",
            isDark ? "text-slate-500" : "text-slate-400"
          )}> | </span>
            <p className={cn(
              `${fontAr} text-[14px] mt-[8px]`,
              isDark ? "text-slate-500" : "text-slate-600"
            )}>
              {t("assistant.subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <ToggleTheme withBg={false} />
            <div className={cn(
              "flex items-center gap-2 rounded-full border px-[16px] py-[8px] transition-colors",
              isDark ? "border-slate-600 bg-[#0F172A80]" : "border-slate-300 bg-slate-100/50"
            )}>
               <span className="rounded-full h-3 w-3 bg-green-500"></span>
                <span className={cn(
                  `${fontAr} text-[14px]`,
                  isDark ? "text-slate-400" : "text-slate-600"
                )}>{t("assistant.connectedNow")}</span>
            </div>
            
            {/* <Avatar className="w-9 h-9 border border-slate-600 shrink-0">
              <AvatarImage src="/profile.svg" />
              <AvatarFallback>MA</AvatarFallback>
            </Avatar> */}
          </div>
        </div>
      <div className={cn(
        "flex flex-col flex-1 self-stretch min-h-0 overflow-hidden relative transition-colors duration-200",
        isDark 
          ? "[background:radial-gradient(50%_50%_at_-4325%_-4325%,rgba(59,130,246,0.03)_1%,rgba(59,130,246,0)_1%)]" 
          : "bg-white"
      )}>
        <div className="absolute w-[50%] h-[50%] top-[-10%] left-[-10%] rounded-full blur-[70px] pointer-events-none" style={{backgroundColor: isDark ? "rgba(37, 99, 235, 0.1)" : "rgba(30, 58, 138, 0.05)"}} />
        <div className="absolute w-[40%] h-[40%] top-[70%] left-[50%] rounded-full blur-[70px] pointer-events-none" style={{backgroundColor: "rgba(79, 70, 229, 0.08)"}} />

        <div className="flex flex-col flex-1 min-h-0 py-6 md:py-10">
          <div className="ms-[32px] me-[64px] flex flex-col gap-6 md:gap-8 min-h-[80vh]">
            {messages.length === 0 ? (
              <>
                <div className="flex gap-6">
                  <div className={cn(
                    "flex items-center justify-center p-3 rounded-3xl w-14 h-14 text-white",
                    isDark ? "bg-blue-600" : "bg-[#1E3A8A]"
                  )}>
                  <img src="/assets/images/icons/pot.svg" alt="Assistant Icon" className="w-16 h-16 mx-auto" />
                  </div>
               
                <Card className={cn(
                  "relative flex flex-col gap-3 p-4 md:p-6 rounded-2xl rounded-tr-none backdrop-blur w-full border transition-colors",
                  isDark 
                    ? "bg-[#111827b2] border-[#ffffff14]" 
                    : "bg-slate-50/80 border-slate-200"
                )}>
                  <button type="button" className={cn(
                    "absolute top-4 right-4 p-2 rounded-lg",
                    isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                  )} aria-label={t("assistant.settings")}>
                  
                  </button>
                  <CardContent className="p-0 space-y-3">
                    <h2 className={cn(
                      `${fontAr} font-medium text-base md:text-lg`,
                      isDark ? "text-white" : "text-slate-900"
                    )}>{t("assistant.welcome")}</h2>
                    <p className={cn(
                      `${fontAr} font-normal text-sm md:text-base leading-relaxed`,
                      isDark ? "text-slate-300" : "text-slate-600"
                    )}>
                      {t("assistant.intro")}
                    </p>
                  </CardContent>
                </Card>
                 </div>
              </>
            ) : (
              <div className="flex flex-col gap-4 w-full">
                {messages.map((msg, i) => (
                  <Card
                    key={`${msg.role}-${i}-${msg.content.slice(0, 12)}`}
                    className={cn(
                      "w-full max-w-[95%] sm:max-w-[85%] p-4 rounded-2xl border backdrop-blur transition-colors",
                      msg.role === "user" 
                        ? isDark 
                          ? "bg-[#1e3a8a4c] border-[#3b82f64c] mr-0 ml-auto" 
                          : "bg-[#1E3A8A]/10 border-[#1E3A8A]/30 mr-0 ml-auto"
                        : isDark 
                          ? "bg-[#111827b2] border-[#ffffff14]" 
                          : "bg-slate-100/80 border-slate-300"
                    )}
                  >
                    <p className={cn(
                      `${fontAr} text-sm leading-6 text-right`,
                      msg.role === "user" 
                        ? isDark ? "text-slate-200" : "text-[#1E3A8A]"
                        : isDark ? "text-slate-300" : "text-slate-700"
                    )}>
                      {msg.content}
                    </p>
                  </Card>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3 w-full mt-auto">
              <div className="flex gap-2">
            
              <img src={`/assets/images/icons/suggetions${isDark ? "" : "-light"}.svg`} alt="" />
              <p className={cn(
                `${fontAr} font-normal text-sm`,
                isDark ? "text-slate-400" : "text-slate-600"
              )}>{t("assistant.suggestedQuestions")}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full items-stretch">
                {SUGGESTED.map((item) => (
                  <Button
                    key={item.questionKey}
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-full min-h-12 flex items-center justify-center text-right px-4 py-3 rounded-xl border transition-colors",
                      isDark
                        ? "bg-[#0f172a99] border-[#3b82f64c] hover:bg-[#0f172a] text-slate-200"
                        : "bg-white/80  border-slate-100 hover:bg-slate-100  backdrop-blur-lg text-slate-700"
                    )}
                    onClick={() => sendMessage(t(item.questionKey), item.responseKey)}
                  >
                    <span className={`${fontAr} font-normal text-sm`}>{t(item.questionKey)}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 pb-6 md:pb-8 pt-2">
          <form
            onSubmit={handleSubmit}
            className={cn(
              "flex ms-[32px] me-[64px] items-center gap-2 p-2 rounded-2xl border shadow-[0px_20px_50px_#0000004c] backdrop-blur transition-colors",
              isDark 
                ? "bg-[#111827b2] border-[#ffffff14]" 
                : "bg-white/80 border-slate-300"
            )}
          >
            <button type="button" className={cn(
              "p-2 rounded-lg shrink-0",
              isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
            )} aria-label={t("assistant.attach")}>
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-start px-2 md:px-4 py-2 flex-1 min-w-0">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t("assistant.inputPlaceholder")}
                className={cn(
                  `${fontAr} font-normal text-sm md:text-base bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 min-w-0`,
                  isDark ? "text-slate-500" : "text-slate-600"
                )}
              />
            </div>
            <button type="button" className={cn(
              "p-2 rounded-lg shrink-0",
              isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
            )} aria-label={t("assistant.voice")}>
              <Mic className="w-5 h-5" />
            </button>
            <button type="submit" className={cn(
              "p-3 rounded-xl text-white transition-colors shrink-0",
              isDark ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1E3A8A] hover:bg-[#1a2f5e]"
            )} aria-label={t("assistant.send")}>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </AppLayoutAssistant>
  );
};
