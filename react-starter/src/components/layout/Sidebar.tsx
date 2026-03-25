import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Bell,
  ClipboardCheck,
  Users,
  Shield,
  Building2,
  Package,
  Boxes,
  Calculator,
  GitBranch,
  BookOpen,
  Tags,
  MapPin,
  Hash,
  FolderKanban,
  Map,
  RotateCcw,
  Zap,
  Gift,
  FileText,
  Receipt,
  Landmark,
  ShieldAlert,
  AlertTriangle,
  ScrollText,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: LucideIcon;
  path: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "SYSTEM",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
      { label: "Notifications", icon: Bell, path: "/notifications" },
      { label: "My Tasks", icon: ClipboardCheck, path: "/tasks" },
    ],
  },
  {
    title: "MASTER DATA",
    items: [
      { label: "Users", icon: Users, path: "/master/users" },
      { label: "Roles & Permissions", icon: Shield, path: "/master/roles" },
      { label: "Customers", icon: Building2, path: "/master/customers" },
      { label: "Products", icon: Package, path: "/master/products" },
      { label: "Packages", icon: Boxes, path: "/master/packages" },
      { label: "Manday Rates", icon: Calculator, path: "/master/manday-rates" },
      { label: "Workflow Templates", icon: GitBranch, path: "/master/workflows" },
      { label: "Item Catalog", icon: BookOpen, path: "/master/items" },
      { label: "Cost Categories", icon: Tags, path: "/master/cost-categories" },
      { label: "Visit Types", icon: MapPin, path: "/master/visit-types" },
      { label: "Doc Running Rules", icon: Hash, path: "/master/doc-rules" },
    ],
  },
  {
    title: "PROJECT",
    items: [
      { label: "All Projects", icon: FolderKanban, path: "/projects" },
    ],
  },
  {
    title: "SITE VISIT",
    items: [
      { label: "Site Visits", icon: Map, path: "/visits" },
    ],
  },
  {
    title: "REVISIT",
    items: [
      { label: "Revisit Management", icon: RotateCcw, path: "/revisit" },
    ],
  },
  {
    title: "ACTIVATION",
    items: [
      { label: "Activation Requests", icon: Zap, path: "/activation" },
    ],
  },
  {
    title: "DONATION",
    items: [
      { label: "Donation Memos", icon: Gift, path: "/donation" },
    ],
  },
  {
    title: "HANDOVER",
    items: [
      { label: "MK Documents", icon: FileText, path: "/handover" },
    ],
  },
  {
    title: "COST & FINANCE",
    items: [
      { label: "Expenses", icon: Receipt, path: "/expenses" },
      { label: "Guarantee/Bond", icon: Landmark, path: "/guarantee" },
    ],
  },
  {
    title: "GOVERNANCE",
    items: [
      { label: "Governance Dashboard", icon: ShieldAlert, path: "/governance" },
      { label: "Violation Log", icon: AlertTriangle, path: "/governance/violations" },
      { label: "Audit Log", icon: ScrollText, path: "/governance/audit" },
    ],
  },
  {
    title: "REPORTS",
    items: [
      { label: "Reports", icon: BarChart3, path: "/reports" },
    ],
  },
];

export const SIDEBAR_WIDTH_EXPANDED = 260;
export const SIDEBAR_WIDTH_COLLAPSED = 72;

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  const width = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  const isActive = (path: string) => {
    if (path === "/governance") {
      return location.pathname === path;
    }
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <aside
      className="fixed left-0 top-0 h-screen flex flex-col z-40"
      style={{
        width,
        backgroundColor: "#1E293B",
        transition: "width 200ms ease-in-out",
      }}
    >
      {/* Logo Area */}
      <div className="flex items-center justify-between h-16 px-4 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2 overflow-hidden">
          <div
            className="flex items-center justify-center rounded-lg font-bold text-white shrink-0"
            style={{
              width: 36,
              height: 36,
              backgroundColor: "#0284C7",
              fontSize: 16,
            }}
          >
            B
          </div>
          {!collapsed && (
            <span className="text-white font-semibold text-lg whitespace-nowrap">
              BMS
            </span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="text-white/60 hover:text-white p-1 rounded transition-colors shrink-0"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 scrollbar-thin">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title} className="mb-2">
            {/* Section Title */}
            {!collapsed && (
              <div
                className="px-4 py-1.5 text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {section.title}
              </div>
            )}
            {collapsed && <div className="mx-auto my-1 w-6 border-t border-white/10" />}

            {/* Items */}
            {section.items.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  title={collapsed ? item.label : undefined}
                  className="relative flex items-center gap-3 mx-2 rounded-md transition-colors"
                  style={{
                    padding: collapsed ? "8px 0" : "8px 12px",
                    justifyContent: collapsed ? "center" : "flex-start",
                    backgroundColor: active ? "rgba(2,132,199,0.10)" : "transparent",
                    color: active ? "#0284C7" : "rgba(255,255,255,0.70)",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = active
                      ? "rgba(2,132,199,0.10)"
                      : "transparent";
                  }}
                >
                  {/* Active left border indicator */}
                  {active && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r"
                      style={{
                        width: 3,
                        height: 20,
                        backgroundColor: "#0284C7",
                      }}
                    />
                  )}
                  <Icon size={20} className="shrink-0" />
                  {!collapsed && (
                    <span className="text-sm whitespace-nowrap truncate">
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Area */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <div
          className="flex items-center gap-3 rounded-md p-2"
          style={{
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <UserCircle size={32} className="shrink-0" style={{ color: "rgba(255,255,255,0.60)" }} />
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="text-sm font-medium text-white truncate">Admin</div>
              <div className="text-xs truncate" style={{ color: "rgba(255,255,255,0.45)" }}>
                IT Admin
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
