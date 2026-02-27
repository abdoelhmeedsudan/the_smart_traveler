import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";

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
  return (
    <Card className="p-4 md:p-5 bg-[#1E293B] rounded-xl backdrop-blur">
      <CardContent className="p-0 flex justify-between items-center gap-3 md:gap-4">
        
        <div className="min-w-0">
          <p className={`${fontAr} text-slate-400 text-xs md:text-sm [direction:rtl] truncate`}>
            {label}
          </p>
          <p className={`${fontAr} font-bold ${valueColor} text-xl md:text-2xl [direction:rtl] truncate`}>
            {value}
          </p>
        </div>
        <div className={`flex items-center justify-center w-[46px] h-[46px] rounded-[14px] shrink-0 ${iconBgColor}`}>
          {/* <Icon className="w-5 h-5 md:w-6 md:h-6" /> */}
          <img src={iconUrl} alt={label} width={20} height={20}  />
        </div>
      </CardContent>
    </Card>
  );
}
