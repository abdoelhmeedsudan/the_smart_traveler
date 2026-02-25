import { NavLink, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { fontAr } from "../../lib/constants";
import { useTranslation } from "../../i18n";
import { navigationItems, sidebarActionItems, aiToolItems } from "../../config/navConfig";
import { UserCard } from "./UserCard";

type SidebarLinkProps = Readonly<{
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
}>;

function SidebarLink({ to, icon: Icon, label, active }: SidebarLinkProps): JSX.Element {
  return (
    <NavLink
      to={to}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors [direction:rtl]",
        active ? "bg-[#2C3149] text-blue-400" : "text-slate-400 hover:text-slate-200 hover:bg-white/5",
      )}
    >
      {active && <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" aria-hidden />}
      <span className={cn("flex-1 truncate", fontAr)}>{label}</span>
      <Icon className={cn("w-5 h-5 shrink-0", active && "text-blue-400")} />
    </NavLink>
  );
}

function SidebarSection({ title, children }: Readonly<{ title: string; children: React.ReactNode }>): JSX.Element {
  return (
    <div className="space-y-1.5">
      <p className={cn("px-3 py-1 text-xs text-slate-500", fontAr)}>{title}</p>
      {children}
    </div>
  );
}

function isNavActive(pathname: string, to: string): boolean {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
}

export function AppSidebar(): JSX.Element {
  const pathname = useLocation().pathname;
  const t = useTranslation();

  return (
    <aside className="flex flex-col w-72 shrink-0 h-full min-h-0 bg-[#151C2E]">
      <div className="flex flex-col items-center gap-1.5 pt-6 pb-6 px-4">
        <div className="relative">
          <span className="text-2xl font-bold bg-gradient-to-b from-purple-400 to-pink-400 bg-clip-text text-transparent">
            V.
          </span>
          <span className="absolute -bottom-0.5 -left-1 w-1.5 h-1.5 rounded-full bg-pink-400" aria-hidden />
        </div>
        <p className={cn("text-slate-400 text-xs text-center", fontAr)}>{t("sidebar.appTitle")}</p>
      </div>

      <nav className="flex-1 flex flex-col gap-6 px-3 overflow-y-auto min-h-0">
        <SidebarSection title={t("sidebar.nav")}>
          {navigationItems.map((item) => (
            <SidebarLink
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={t(item.labelKey)}
              active={isNavActive(pathname, item.to)}
            />
          ))}
        </SidebarSection>

        <SidebarSection title={t("sidebar.actions")}>
          {sidebarActionItems.map((item) => (
            <SidebarLink
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={t(item.labelKey)}
              active={pathname === item.to}
            />
          ))}
        </SidebarSection>

        <SidebarSection title={t("sidebar.aiTools")}>
          {aiToolItems.map((item) => (
            <SidebarLink
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={t(item.labelKey)}
              active={pathname === "/assistant"}
            />
          ))}
        </SidebarSection>
      </nav>

      <div className="mt-auto shrink-0">
        <UserCard />
      </div>
    </aside>
  );
}
