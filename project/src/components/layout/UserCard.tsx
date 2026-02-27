import { LogOut } from "lucide-react";
import { cn } from "../../lib/utils";
import { fontAr } from "../../lib/constants";
import { useTranslation } from "../../i18n";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";

export function UserCard(): JSX.Element {
  const t = useTranslation();
  return (
    <div
      className={cn(
        fontAr,
        "flex flex-col gap-2 sm:gap-3 m-[16px] p-[16px] sm:p-4 bg-[#1E293B80] rounded-xl border border-slate-700",
      )}
    >
      <div className="flex items-center gap-2 sm:gap-3 [direction:rtl] min-w-0">
        <Avatar className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border-2 border-blue-500/60">
          <AvatarFallback className="bg-slate-600 text-slate-200 text-xs sm:text-sm">م ع</AvatarFallback>
        </Avatar>
        <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
          <span className="text-slate-100 font-medium text-xs sm:text-sm truncate">{t("userCard.name")}</span>
          <span className="text-slate-400 text-[10px] sm:text-xs truncate">{t("userCard.role")}</span>
        </div>
      </div>
      <Button
        type="button"
        className="w-full mt-[18px] rounded-lg bg-[#373F5C] text-white hover:bg-[#3d4663] h-8 sm:h-9 text-xs sm:text-sm"
        asChild
      >
        <a href="/login" className="flex items-center justify-center gap-2">
          <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">{t("userCard.logout")}</span>
        </a>
      </Button>
    </div>
  );
}
