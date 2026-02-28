import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { useTheme } from "../../contexts/ThemeContext";
import { cn } from "../../lib/utils";

const fontAr = "[font-family:'IBM_Plex_Sans_Arabic',Helvetica]";

type MetricCardProps = {
  label: string;
  value: string;
  icon?: LucideIcon;
  valueColor?: string;
  iconBgColor?: string;
  iconUrl?: string;
};

export function MetricCard({ label, value, valueColor = "bg-slate-800", iconBgColor = "bg-slate-800", iconUrl }: MetricCardProps): JSX.Element {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card className={cn(
      "p-4 md:p-5 rounded-xl backdrop-blur transition-colors duration-200",
      isDark ? "bg-[#1E293B]" : "bg-white"
    )}>
      <CardContent className="p-0 flex justify-between items-center gap-3 md:gap-4">
        
        <div className="min-w-0">
          <p className={cn(
            `${fontAr} text-xs md:text-sm [direction:rtl] truncate`,
            isDark ? "text-slate-400" : "text-slate-600"
          )}>
            {label}
          </p>
          <p className={cn(
            `${fontAr} font-bold text-xl md:text-2xl [direction:rtl] truncate`,
            valueColor
          )}>
            {value}
          </p>
        </div>
        <div className={cn(
          "flex items-center justify-center w-[46px] h-[46px] rounded-[14px] shrink-0",
          iconBgColor
        )}>
          {/* <Icon className="w-5 h-5 md:w-6 md:h-6" /> */}
          <img src={iconUrl} alt={label} width={20} height={20}  />
        </div>
      </CardContent>
    </Card>
  );
}
