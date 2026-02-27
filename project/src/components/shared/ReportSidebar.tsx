import {
  Check,
  MapPin,
  Clock,
  FileText,
  Sparkles,
  MessageCircle,
  ArrowRight,
  CircleCheck,
  RotateCcw
} from "lucide-react";

export function ReportSidebar(): JSX.Element {
  return (
    <div className="w-[360px] min-h-screen  text-white p-6 space-y-8" dir="rtl">
      
      {/* ===== Timeline Section ===== */}
      <div>
        <h3 className="text-sm text-slate-400 mb-6">مراحل التقديم الذكية</h3>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute right-3.5 top-2 bottom-2 w-[2px] bg-slate-700"></div>

          <div className="space-y-8">

            {/* Step 1 - Completed */}
            <div className="relative flex items-start gap-4">
              <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 shadow-lg">
                <Check size={16} />
              </div>
              <div>
                <h4 className="font-medium">تفاصيل البحث</h4>
                <p className="text-xs text-blue-400">مكتمل</p>
              </div>
            </div>

            {/* Step 2 - Active */}
            <div className="relative flex items-start gap-4">
              <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500">
                <MapPin size={16} className="text-blue-400" />
              </div>
              <div>
                <h4 className="font-medium">تحديد الموقع</h4>
                <p className="text-xs text-blue-400">المرحلة الحالية</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-start gap-4 opacity-50">
              <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-slate-700">
                <Clock size={16} />
              </div>
              <div>
                <h4 className="font-medium">جدولة المواعيد</h4>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex items-start gap-4 opacity-50">
              <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-slate-700">
                <FileText size={16} />
              </div>
              <div>
                <h4 className="font-medium">توليد المسودة</h4>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ===== Templates Card ===== */}
      <div className="bg-gradient-to-br from-blue-900/40 to-slate-800/60 backdrop-blur-md p-5 rounded-2xl border border-slate-700 shadow-xl">
        
        <div className="flex items-center gap-3">
            <img src="/assets/images/icons/lamp.svg" alt="Templates Icon" className="w-5 h-5" />
          <h4 className="font-semibold">نصائح التقارير</h4>
          
        </div>

        <p className="text-sm text-slate-400 space-y-0 my-[15px]  leading-relaxed">
          للحصول على أفضل النتائج يرجى إضافة تفاصيل دقيقة
          واختيار الأقسام التي تهمك بعناية.
        </p>

        <div className="flex flex-col gap-3">
          <button className="w-full flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition p-3 rounded-xl text-sm">
            <CircleCheck size={16} className="text-blue-400" />
            <span>تقرير رسمي مع معايرة</span>
            {/* <ArrowRight size={16} /> */}
          </button>

          <button className="w-full flex items-center gap-2 bg-slate-800 hover:bg-slate-700 transition p-3 rounded-xl text-sm">
            <CircleCheck size={16} className="text-blue-400" />
            <span>حدد الأولويات بوضوح</span>
            {/* <ArrowRight size={16} /> */}
          </button>
        </div>
      </div>

      {/* ===== AI Assistant Card ===== */}
      <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-5 shadow-lg">
        
        <div className="flex flex-col gap-3 ">
          <h4 className="font-semibold flex items-center gap-2 text-slate-400">
                <img src="/assets/images/icons/robot.svg" alt="AI Assistant Icon" className="w-5 h-5" />
            {/* <Sparkles size={16} className="text-blue-400" /> */}
           معاينة فورية (AI)
          </h4>
          <div className="w-20 h-2 bg-blue-700/40 rounded-full"></div>
        </div>

        <div className="w-full mt-5 bg-[#12121280] hover:bg-slate-700 transition p-3 rounded-xl border-2 border-slate-700 border-dotted text-xs flex flex-col items-center justify-center gap-2">
          <RotateCcw size={16} className="text-blue-400" />
          <div className="text-slate-400 mt-3">
           جاري تحليل البيانات وتحضير المسودة...
          </div>
        </div>
      </div>

    </div>
  );
}