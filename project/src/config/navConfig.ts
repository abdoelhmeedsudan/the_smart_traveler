import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, FileText, PlusCircle, Sparkles, Eye } from "lucide-react";

export type NavItem = { labelKey: string; icon: LucideIcon; to: string };
export type ActionItem = { labelKey: string; icon: LucideIcon; to?: string };

export const navigationItems: NavItem[] = [
  { labelKey: "sidebar.dashboard", icon: LayoutDashboard, to: "/" },
  { labelKey: "sidebar.reports", icon: FileText, to: "/reports" },
];

export const actionItemsDashboard: ActionItem[] = [
  { labelKey: "sidebar.newReport", icon: PlusCircle, to: "/reports/new" },
  { labelKey: "sidebar.newReport", icon: Eye },
  { labelKey: "sidebar.assistant", icon: Sparkles, to: "/assistant" },
];

export const actionItemsAssistant: ActionItem[] = [
  { labelKey: "sidebar.newReport", icon: PlusCircle, to: "/reports/new" },
];

export const aiToolItems = [
  { labelKey: "sidebar.assistant", icon: Sparkles, to: "/assistant" },
];

export const sidebarActionItems: { labelKey: string; icon: LucideIcon; to: string }[] = [
  { labelKey: "sidebar.newReport", icon: PlusCircle, to: "/reports/new" },
];

export const isReportsActive = (pathname: string) =>
  pathname === "/reports" || pathname.startsWith("/reports/");
