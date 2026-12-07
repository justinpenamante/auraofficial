import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FolderOpen,
  ScanText,
  CalendarCheck,
  BookOpen,
  Sparkles,
  LayoutTemplate,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface SidebarProps {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onToggleCollapse?: () => void;
  onMobileClose?: () => void;
}

const navigation = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Classes & Sections",
    icon: Users,
    path: "/classes",
  },
  {
    name: "Learning Materials",
    icon: FolderOpen,
    path: "/materials",
  },
  {
    name: "Assessments",
    icon: ClipboardList,
    path: "/assessments",
  },
  {
    name: "Assessment Checking",
    icon: ScanText,
    path: "/checking",
  },
  {
    name: "Attendance",
    icon: CalendarCheck,
    path: "/attendance",
  },
  {
    name: "Gradebook",
    icon: BookOpen,
    path: "/gradebook",
  },
  {
    name: "AI Assistant",
    icon: Sparkles,
    path: "/ai-assistant",
  },
  {
    name: "Instructional Templates",
    icon: LayoutTemplate,
    path: "/templates",
  },
  {
    name: "Analytics",
    icon: ChartNoAxesCombined,
    path: "/analytics",
  },
];

export default function Sidebar({
  collapsed = false,
  mobileOpen = false,
  onToggleCollapse,
  onMobileClose,
}: SidebarProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const labelClass = collapsed
    ? "block md:hidden"
    : "block md:hidden xl:block";

  const itemAlignment = collapsed
    ? "justify-start md:justify-center"
    : "justify-start md:justify-center xl:justify-start";

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onMobileClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh w-64 shrink-0 flex-col
          bg-sidebar text-sidebar-foreground
          transition-[width,transform] duration-300 ease-in-out
          md:sticky md:top-0 md:z-40 md:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full invisible md:visible"}
          ${collapsed ? "md:w-20" : "md:w-20 xl:w-64"}
        `}
      >
        {/* Branding */}
        <div
          className={`
            relative border-b border-sidebar-border
            ${collapsed
              ? "px-6 py-6 md:px-2"
              : "px-6 py-6 md:px-2 xl:px-6"}
          `}
        >
          {/* Full Branding */}
          <div className={labelClass}>
            <h1 className="text-2xl font-bold tracking-wide">
              AURA
            </h1>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Automated Unit-planning and
              <br />
              Responsive Assessment
            </p>
          </div>

          {/* Compact Branding */}
          <div
            className={`
              hidden items-center justify-center
              ${collapsed ? "md:flex" : "md:flex xl:hidden"}
            `}
          >
            <div className="flex size-11 items-center justify-center rounded-xl bg-sidebar-primary text-xl font-bold text-sidebar-primary-foreground">
              A
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onMobileClose}
            className="absolute right-3 top-5 rounded-lg p-2 text-slate-400 transition-colors hover:bg-sidebar-accent hover:text-white md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Desktop Collapse Button */}
        <div className="hidden border-b border-sidebar-border px-3 py-2 xl:block">
          <button
            type="button"
            aria-label={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            aria-expanded={!collapsed}
            title={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            onClick={onToggleCollapse}
            className={`
              flex w-full items-center gap-3 rounded-lg
              px-3 py-2 text-sm text-slate-400
              transition-colors hover:bg-sidebar-accent
              hover:text-white
              ${collapsed ? "justify-center" : ""}
            `}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} />
            ) : (
              <>
                <PanelLeftClose size={19} />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        </div>

        {/* Main Navigation */}
        <nav
          aria-label="Workspace navigation"
          className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-5"
        >
          <p
            className={`mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 ${labelClass}`}
          >
            Workspace
          </p>

          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              title={item.name}
              aria-label={item.name}
              onClick={onMobileClose}
              className={({ isActive }) =>
                `
                  flex w-full items-center gap-3
                  rounded-lg px-3 py-3
                  text-left text-sm font-medium
                  transition-colors
                  ${itemAlignment}
                  ${
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }
                `
              }
            >
              <item.icon
                size={20}
                className="shrink-0"
              />

              <span className={labelClass}>
                {item.name}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Navigation */}
        <div className="space-y-1 border-t border-sidebar-border p-3">
          {/* Settings */}
          <NavLink
            to="/settings"
            title="Settings"
            aria-label="Settings"
            onClick={onMobileClose}
            className={({ isActive }) =>
              `
                flex w-full items-center gap-3
                rounded-lg px-3 py-3
                text-sm font-medium transition-colors
                ${itemAlignment}
                ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }
              `
            }
          >
            <Settings
              size={20}
              className="shrink-0"
            />

            <span className={labelClass}>
              Settings
            </span>
          </NavLink>

          {/* Logout */}
          <button
            type="button"
            title="Logout"
            aria-label="Logout"
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
            className={`
              flex w-full items-center gap-3
              rounded-lg px-3 py-3 text-sm
              text-red-400 transition-colors
              hover:bg-sidebar-accent
              ${itemAlignment}
            `}
          >
            <LogOut
              size={20}
              className="shrink-0"
            />

            <span className={labelClass}>
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
