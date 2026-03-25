import React from "react";
import {
  FolderKanban,
  Clock,
  Zap,
  ZapOff,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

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

const kpiCards = [
  {
    label: "โครงการทั้งหมด",
    value: "42",
    icon: FolderKanban,
    iconColor: COLORS.azure,
    iconBg: "#DBEAFE",
  },
  {
    label: "รอการอนุมัติ",
    value: "8",
    icon: Clock,
    iconColor: "#D97706",
    iconBg: "#FEF3C7",
  },
  {
    label: "Activation Active",
    value: "156",
    icon: Zap,
    iconColor: COLORS.complianceGreen,
    iconBg: "#CCFBF1",
  },
  {
    label: "Activation Expired",
    value: "12",
    icon: ZapOff,
    iconColor: COLORS.govRed,
    iconBg: "#FFE4E6",
  },
  {
    label: "ต้นทุนสะสม",
    value: "฿12.4M",
    icon: TrendingUp,
    iconColor: COLORS.azure,
    iconBg: "#DBEAFE",
  },
  {
    label: "Violations เปิด",
    value: "3",
    icon: AlertTriangle,
    iconColor: COLORS.govRed,
    iconBg: "#FFE4E6",
  },
];

const projectStatusData = [
  { tier: "Low", count: 18, fill: "#0D9488" },
  { tier: "Med", count: 12, fill: "#D97706" },
  { tier: "High", count: 8, fill: "#EA580C" },
  { tier: "Critical", count: 4, fill: "#BE123C" },
];

const violationsTrendData = [
  { week: "W1", violations: 5 },
  { week: "W2", violations: 3 },
  { week: "W3", violations: 7 },
  { week: "W4", violations: 4 },
  { week: "W5", violations: 6 },
  { week: "W6", violations: 2 },
  { week: "W7", violations: 8 },
  { week: "W8", violations: 3 },
];

const pendingApprovals = [
  {
    item: "เพิ่ม Activation ใหม่ - SKU-0412",
    type: "Activation",
    project: "Q1 Promo Campaign",
    date: "22 มี.ค. 2026",
    status: "รอผู้จัดการ",
  },
  {
    item: "แก้ไข Budget Phase 2",
    type: "งบประมาณ",
    project: "Digital Transformation",
    date: "21 มี.ค. 2026",
    status: "รอ CFO",
  },
  {
    item: "ต่ออายุสัญญา Vendor-X",
    type: "สัญญา",
    project: "IT Infrastructure",
    date: "20 มี.ค. 2026",
    status: "รอจัดซื้อ",
  },
  {
    item: "เปลี่ยนแปลง Scope งาน",
    type: "Change Request",
    project: "ERP Migration",
    date: "19 มี.ค. 2026",
    status: "รอ PMO",
  },
  {
    item: "อนุมัติค่าใช้จ่ายพิเศษ",
    type: "งบประมาณ",
    project: "Marketing Revamp",
    date: "18 มี.ค. 2026",
    status: "รอผู้อำนวยการ",
  },
];

const revisitUsage = [
  {
    product: "Cloud Server A",
    quota: 100,
    used: 78,
    remaining: 22,
    status: "ปกติ",
  },
  {
    product: "API Gateway",
    quota: 500,
    used: 489,
    remaining: 11,
    status: "ใกล้หมด",
  },
  {
    product: "Storage Tier-1",
    quota: 200,
    used: 120,
    remaining: 80,
    status: "ปกติ",
  },
  {
    product: "License Pack B",
    quota: 50,
    used: 50,
    remaining: 0,
    status: "หมดแล้ว",
  },
  {
    product: "CDN Bandwidth",
    quota: 1000,
    used: 650,
    remaining: 350,
    status: "ปกติ",
  },
];

function getUsageStatusColor(status: string) {
  switch (status) {
    case "ปกติ":
      return "bg-emerald-100 text-emerald-700";
    case "ใกล้หมด":
      return "bg-amber-100 text-amber-700";
    case "หมดแล้ว":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

const DashboardPage: React.FC = () => {
  const today = new Date().toLocaleDateString("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ backgroundColor: COLORS.background }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: COLORS.navy }}>
            แดชบอร์ดผู้บริหาร
          </h1>
          <p className="text-sm mt-1" style={{ color: COLORS.muted }}>
            {today}
          </p>
        </div>
      </div>

      {/* Row 1: KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-3"
              style={{ borderBottom: `3px solid ${card.iconColor}` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: COLORS.muted }}>
                  {card.label}
                </span>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: card.iconBg }}
                >
                  <Icon size={16} style={{ color: card.iconColor }} />
                </div>
              </div>
              <span className="text-2xl font-bold" style={{ color: COLORS.azure }}>
                {card.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Status Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-sm font-semibold mb-4" style={{ color: COLORS.navy }}>
            สถานะโครงการ
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={projectStatusData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="tier" tick={{ fontSize: 12, fill: COLORS.muted }} />
              <YAxis tick={{ fontSize: 12, fill: COLORS.muted }} />
              <Tooltip />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {projectStatusData.map((entry, index) => (
                  <rect key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Violations Trend Line Chart */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-sm font-semibold mb-4" style={{ color: COLORS.navy }}>
            แนวโน้ม Violations
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={violationsTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: COLORS.muted }} />
              <YAxis tick={{ fontSize: 12, fill: COLORS.muted }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="violations"
                stroke={COLORS.govRed}
                strokeWidth={2}
                dot={{ fill: COLORS.govRed, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approvals Table */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-sm font-semibold mb-4" style={{ color: COLORS.navy }}>
            รายการรออนุมัติล่าสุด
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                  {["รายการ", "ประเภท", "โครงการ", "วันที่ส่ง", "สถานะ"].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 px-2 font-medium"
                      style={{ color: COLORS.muted, fontSize: "0.75rem" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingApprovals.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-slate-50"
                    style={{ borderBottom: `1px solid ${COLORS.border}` }}
                  >
                    <td className="py-2.5 px-2 font-medium" style={{ color: COLORS.ink }}>
                      {row.item}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.type}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.project}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.date}
                    </td>
                    <td className="py-2.5 px-2">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Revisit Usage Table */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-sm font-semibold mb-4" style={{ color: COLORS.navy }}>
            Revisit Usage สรุป
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                  {["ผลิตภัณฑ์", "Quota", "ใช้แล้ว", "เหลือ", "สถานะ"].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 px-2 font-medium"
                      style={{ color: COLORS.muted, fontSize: "0.75rem" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {revisitUsage.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-slate-50"
                    style={{ borderBottom: `1px solid ${COLORS.border}` }}
                  >
                    <td className="py-2.5 px-2 font-medium" style={{ color: COLORS.ink }}>
                      {row.product}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.quota}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.used}
                    </td>
                    <td className="py-2.5 px-2" style={{ color: COLORS.muted }}>
                      {row.remaining}
                    </td>
                    <td className="py-2.5 px-2">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getUsageStatusColor(row.status)}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
