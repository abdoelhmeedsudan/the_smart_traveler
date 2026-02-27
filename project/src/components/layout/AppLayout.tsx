import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { useTranslation } from "../../i18n";
import { AppSidebar } from "./AppSidebar";
// import { Header } from "./Header";

type AppLayoutProps = Readonly<{ children: React.ReactNode }>;

const sidebarBase =
  "fixed lg:sticky top-0 bottom-0 z-40 h-screen max-h-screen w-72 max-w-[85vw] lg:max-w-none flex flex-col shrink-0 overflow-hidden transition-transform duration-300 ease-out lg:translate-x-0 bg-[#151C2E] border border-[#FFFFFF14] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]";

export function AppLayout({ children }: AppLayoutProps): JSX.Element {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const t = useTranslation();

  return (
    <div className="flex min-h-screen bg-app-slate-50 dark:bg-app-gray-900">
      <div
        className={cn(
          "lg:hidden fixed inset-0 bg-black/60 z-40 transition-opacity",
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={() => setSidebarOpen(false)}
        aria-hidden
      />

      <aside className={cn(sidebarBase, sidebarOpen ? "translate-x-0" : "translate-x-full")}>
        <div className="lg:hidden absolute top-4 left-4 p-2 z-10">
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-lg text-slate-400 hover:text-white"
            aria-label={t("sidebar.closeMenu")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="h-full min-h-0 flex flex-col pt-14 lg:pt-0">
          <AppSidebar />
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 min-h-0 w-full lg:w-auto">
        {/* <Header onMenuClick={() => setSidebarOpen(true)} /> */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">{children}</div>
      </main>
    </div>
  );
}

export function AppLayoutAssistant({ children }: Readonly<{ children: React.ReactNode }>): JSX.Element {
  return <AppLayout>{children}</AppLayout>;
}
