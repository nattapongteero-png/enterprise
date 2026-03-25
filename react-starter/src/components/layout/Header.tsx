import { useLocation } from "react-router";
import { Search, Bell, ChevronRight } from "lucide-react";

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

const pathLabelMap: Record<string, string> = {
  dashboard: "แดชบอร์ด",
  projects: "โครงการ",
  tasks: "งานของฉัน",
  notifications: "การแจ้งเตือน",
  master: "ข้อมูลหลัก",
  users: "ผู้ใช้งาน",
  roles: "บทบาทและสิทธิ์",
  customers: "ลูกค้า/โรงพยาบาล",
  products: "ผลิตภัณฑ์",
  packages: "แพ็กเกจ",
  "manday-rates": "อัตรา Manday",
  workflows: "เทมเพลต Workflow",
  items: "รายการสินค้า",
  "cost-categories": "หมวดต้นทุน",
  "visit-types": "ประเภท Visit",
  "doc-rules": "เลขที่เอกสาร",
  visits: "Site Visit",
  revisit: "Revisit",
  activation: "Activation",
  donation: "Donation",
  handover: "ใบส่งมอบ MK",
  expenses: "ค่าใช้จ่าย",
  guarantee: "เงินค้ำประกัน",
  governance: "ธรรมาภิบาล",
  violations: "Violation Log",
  audit: "Audit Log",
  reports: "รายงาน",
};

function formatSegment(segment: string): string {
  return pathLabelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
}

export default function Header({ collapsed }: HeaderProps) {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <header
      className="flex h-16 items-center justify-between border-b bg-white px-6"
      style={{ borderColor: "#E2E8F0" }}
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm">
        <span className="font-medium" style={{ color: "#0284C7" }}>
          หน้าหลัก
        </span>
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1;
          return (
            <span key={segment + index} className="flex items-center gap-1">
              <ChevronRight size={14} style={{ color: "#94A3B8" }} />
              <span
                className={isLast ? "font-medium" : ""}
                style={{ color: isLast ? "#1E293B" : "#64748B" }}
              >
                {formatSegment(segment)}
              </span>
            </span>
          );
        })}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "#94A3B8" }}
          />
          <input
            type="text"
            placeholder="ค้นหา..."
            className="h-9 w-52 rounded-full border bg-slate-50 pl-9 pr-4 text-sm outline-none transition-colors focus:border-[#0284C7] focus:bg-white"
            style={{ borderColor: "#E2E8F0", color: "#1E293B" }}
          />
        </div>

        {/* Notification bell */}
        <button
          type="button"
          className="relative rounded-lg p-2 transition-colors hover:bg-slate-100"
          aria-label="การแจ้งเตือน"
        >
          <Bell size={20} style={{ color: "#1E293B" }} />
          <span
            className="absolute -right-0.5 -top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full text-[10px] font-bold leading-none text-white"
            style={{ backgroundColor: "#BE123C" }}
          >
            3
          </span>
        </button>

        {/* User avatar */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-slate-100"
        >
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
            style={{ backgroundColor: "#0284C7" }}
          >
            AD
          </div>
        </button>
      </div>
    </header>
  );
}
