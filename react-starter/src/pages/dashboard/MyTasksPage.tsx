import React, { useState } from "react";
import { ClipboardList, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const COLORS = {
  navy: "#1E293B",
  azure: "#0284C7",
  govRed: "#BE123C",
  complianceGreen: "#0D9488",
  ink: "#334155",
  muted: "#64748B",
  border: "#E2E8F0",
  background: "#F1F5F9",
};

type Priority = "สูง" | "กลาง" | "ต่ำ";
type Status = "รอดำเนินการ" | "เสร็จสิ้น" | "ล่าช้า";
type FilterTab = "all" | "pending" | "action" | "done";

interface Task {
  id: number;
  task: string;
  module: string;
  project: string;
  dueDate: string;
  priority: Priority;
  status: Status;
}

const tasks: Task[] = [
  {
    id: 1,
    task: "อนุมัติ Activation SKU-0412",
    module: "Activation",
    project: "Q1 Promo Campaign",
    dueDate: "26 มี.ค. 2026",
    priority: "สูง",
    status: "รอดำเนินการ",
  },
  {
    id: 2,
    task: "ตรวจสอบ Violation Report #V-089",
    module: "Compliance",
    project: "ERP Migration",
    dueDate: "27 มี.ค. 2026",
    priority: "สูง",
    status: "ล่าช้า",
  },
  {
    id: 3,
    task: "รีวิวงบประมาณ Phase 3",
    module: "งบประมาณ",
    project: "Digital Transformation",
    dueDate: "28 มี.ค. 2026",
    priority: "กลาง",
    status: "รอดำเนินการ",
  },
  {
    id: 4,
    task: "อัพเดทเอกสาร Compliance",
    module: "Compliance",
    project: "IT Infrastructure",
    dueDate: "25 มี.ค. 2026",
    priority: "กลาง",
    status: "เสร็จสิ้น",
  },
  {
    id: 5,
    task: "ต่ออายุ Activation ID-2045",
    module: "Activation",
    project: "Cloud Migration",
    dueDate: "24 มี.ค. 2026",
    priority: "สูง",
    status: "ล่าช้า",
  },
  {
    id: 6,
    task: "ตรวจรับงาน Vendor-X",
    module: "จัดซื้อ",
    project: "IT Infrastructure",
    dueDate: "30 มี.ค. 2026",
    priority: "ต่ำ",
    status: "รอดำเนินการ",
  },
  {
    id: 7,
    task: "สรุปรายงานประจำเดือน",
    module: "รายงาน",
    project: "Marketing Revamp",
    dueDate: "31 มี.ค. 2026",
    priority: "ต่ำ",
    status: "รอดำเนินการ",
  },
  {
    id: 8,
    task: "อนุมัติ Change Request CR-015",
    module: "Change Mgmt",
    project: "ERP Migration",
    dueDate: "23 มี.ค. 2026",
    priority: "กลาง",
    status: "เสร็จสิ้น",
  },
];

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "pending", label: "รออนุมัติ" },
  { key: "action", label: "ต้องดำเนินการ" },
  { key: "done", label: "เสร็จสิ้น" },
];

function getPriorityStyle(p: Priority) {
  switch (p) {
    case "สูง":
      return "bg-red-100 text-red-700";
    case "กลาง":
      return "bg-amber-100 text-amber-700";
    case "ต่ำ":
      return "bg-emerald-100 text-emerald-700";
  }
}

function getStatusStyle(s: Status) {
  switch (s) {
    case "รอดำเนินการ":
      return "bg-yellow-100 text-yellow-700";
    case "เสร็จสิ้น":
      return "bg-emerald-100 text-emerald-700";
    case "ล่าช้า":
      return "bg-red-100 text-red-700";
  }
}

const MyTasksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filtered = tasks.filter((t) => {
    if (activeTab === "pending") return t.status === "รอดำเนินการ" && t.module !== "Activation";
    if (activeTab === "action") return t.status === "รอดำเนินการ" || t.status === "ล่าช้า";
    if (activeTab === "done") return t.status === "เสร็จสิ้น";
    return true;
  });

  const pendingCount = tasks.filter((t) => t.status === "รอดำเนินการ").length;
  const lateCount = tasks.filter((t) => t.status === "ล่าช้า").length;
  const doneCount = tasks.filter((t) => t.status === "เสร็จสิ้น").length;

  const statsCards = [
    {
      label: "รอดำเนินการ",
      count: pendingCount,
      icon: Clock,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      label: "ล่าช้า",
      count: lateCount,
      icon: AlertCircle,
      color: COLORS.govRed,
      bg: "#FFE4E6",
    },
    {
      label: "เสร็จสิ้น",
      count: doneCount,
      icon: CheckCircle2,
      color: COLORS.complianceGreen,
      bg: "#CCFBF1",
    },
  ];

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ backgroundColor: COLORS.background }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: COLORS.navy }}>
          งานของฉัน
        </h1>
        <p className="text-sm mt-1" style={{ color: COLORS.muted }}>
          รายการงานที่ต้องดำเนินการและติดตาม
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {statsCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: card.bg }}
              >
                <Icon size={20} style={{ color: card.color }} />
              </div>
              <div>
                <p className="text-2xl font-bold" style={{ color: card.color }}>
                  {card.count}
                </p>
                <p className="text-xs" style={{ color: COLORS.muted }}>
                  {card.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "text-white"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
            style={
              activeTab === tab.key
                ? { backgroundColor: COLORS.azure }
                : { border: `1px solid ${COLORS.border}` }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tasks Table */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList size={18} style={{ color: COLORS.azure }} />
          <h2 className="text-sm font-semibold" style={{ color: COLORS.navy }}>
            รายการงาน ({filtered.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                {["งาน", "โมดูล", "โครงการ", "กำหนดวัน", "ความสำคัญ", "สถานะ"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left py-2.5 px-3 font-medium"
                      style={{ color: COLORS.muted, fontSize: "0.75rem" }}
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50"
                  style={{ borderBottom: `1px solid ${COLORS.border}` }}
                >
                  <td className="py-3 px-3 font-medium" style={{ color: COLORS.ink }}>
                    {row.task}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className="inline-block px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        backgroundColor: "#EFF6FF",
                        color: COLORS.azure,
                      }}
                    >
                      {row.module}
                    </span>
                  </td>
                  <td className="py-3 px-3" style={{ color: COLORS.muted }}>
                    {row.project}
                  </td>
                  <td className="py-3 px-3" style={{ color: COLORS.muted }}>
                    {row.dueDate}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityStyle(row.priority)}`}
                    >
                      {row.priority}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(row.status)}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center" style={{ color: COLORS.muted }}>
                    ไม่พบรายการงาน
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyTasksPage;
