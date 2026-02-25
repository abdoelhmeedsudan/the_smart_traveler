import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const fontAr = "[font-family:'IBM_Plex_Sans_Arabic',Helvetica]";

type MetricCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconColor?: string;
};

export function MetricCard({
  label,
  value,
  icon: Icon,
  iconColor = "text-slate-400",
}: MetricCardProps): JSX.Element {
  return (
    <Card className="p-4 md:p-5 bg-[#111827b2] border-[#ffffff14] rounded-xl backdrop-blur">
      <CardContent className="p-0 flex items-center gap-3 md:gap-4">
        <div className={`p-2 md:p-2.5 rounded-lg bg-slate-800 shrink-0 ${iconColor}`}>
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
        <div className="min-w-0">
          <p className={`${fontAr} text-slate-400 text-xs md:text-sm [direction:rtl] truncate`}>
            {label}
          </p>
          <p className={`${fontAr} font-bold text-white text-xl md:text-2xl [direction:rtl] truncate`}>
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
