import { ShieldAlert, Eye } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── violation pie data ───── */
const pieData = [
  { name: "Visit", value: 5, color: AZURE },
  { name: "Activation", value: 4, color: WARNING },
  { name: "Donation", value: 3, color: GOV_RED },
  { name: "Handover", value: 2, color: GREEN },
  { name: "Other", value: 1, color: "#94A3B8" },
];

/* ───── weekly compliance data ───── */
const weeklyData = [
  { week: "W1", compliance: 96.2 },
  { week: "W2", compliance: 97.0 },
  { week: "W3", compliance: 95.8 },
  { week: "W4", compliance: 97.5 },
  { week: "W5", compliance: 98.0 },
  { week: "W6", compliance: 97.8 },
  { week: "W7", compliance: 98.2 },
  { week: "W8", compliance: 98.5 },
];

/* ───── violation types ───── */
type ViolationStatus = "Open" | "Investigating" | "Resolved";

const vStatusStyle: Record<ViolationStatus, string> = {
  Open: "bg-red-100 text-red-700",
  Investigating: "bg-amber-100 text-amber-700",
  Resolved: "bg-emerald-100 text-emerald-700",
};

interface ViolationRow {
  id: string;
  project: string;
  module: string;
  type: string;
  actor: string;
  detectedAt: string;
  status: ViolationStatus;
}

const violationRows: ViolationRow[] = [
  { id: "V-001", project: "โครงการ รพ.พญาไท 2", module: "Activation", type: "Activation โดยไม่มี Workflow", actor: "สมชาย ใจดี", detectedAt: "2026-03-22", status: "Open" },
  { id: "V-002", project: "โครงการ รพ.กรุงเทพ", module: "Donation", type: "Donation ไม่มี Memo", actor: "สุภาพร วงศ์ดี", detectedAt: "2026-03-20", status: "Open" },
  { id: "V-003", project: "โครงการ รพ.รามา", module: "Handover", type: "แก้ไขเอกสารที่ Approved", actor: "ธนา รักษ์ดี", detectedAt: "2026-03-18", status: "Investigating" },
  { id: "V-004", project: "โครงการ รพ.ศิริราช", module: "Visit", type: "Visit ไม่มี Manday", actor: "วิชัย คงดี", detectedAt: "2026-03-15", status: "Open" },
  { id: "V-005", project: "โครงการ รพ.จุฬา", module: "Visit", type: "Allocation ไม่ครบ 100%", actor: "ปรีชา มั่นคง", detectedAt: "2026-03-12", status: "Resolved" },
];

/* ═══════ Component ═══════ */
export default function GovernanceDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        Governance Dashboard
      </h1>

      {/* ── Zero Tolerance banner ── */}
      <div
        className="flex items-center gap-3 rounded-lg px-5 py-4"
        style={{ backgroundColor: NAVY }}
      >
        <ShieldAlert size={24} className="shrink-0 text-white" />
        <p className="text-sm font-medium text-white">
          ระบบ Zero Tolerance — ไม่มี bypass, ไม่มีเอกสารนอกระบบ, ไม่มี activation นอก workflow
        </p>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Violations เปิด", value: "3", color: GOV_RED, bg: "#FFE4E6" },
          { label: "Exceptions", value: "2", color: WARNING, bg: "#FEF3C7" },
          { label: "Compliance %", value: "98.5%", color: GREEN, bg: "#D1FAE5" },
          { label: "สัปดาห์นี้", value: "+1 violation", color: GOV_RED, bg: "#FFE4E6" },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border p-5 shadow-sm"
            style={{ borderColor: BORDER, backgroundColor: c.bg }}
          >
            <p className="text-xs font-medium text-gray-600">{c.label}</p>
            <p className="mt-1 text-2xl font-bold" style={{ color: c.color }}>
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pie */}
        <div className="rounded-xl border bg-white p-6 shadow-sm" style={{ borderColor: BORDER }}>
          <h2 className="mb-4 text-sm font-semibold" style={{ color: NAVY }}>
            Violations by Module
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {pieData.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line */}
        <div className="rounded-xl border bg-white p-6 shadow-sm" style={{ borderColor: BORDER }}>
          <h2 className="mb-4 text-sm font-semibold" style={{ color: NAVY }}>
            Weekly Compliance Trend
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
              <XAxis dataKey="week" tick={{ fill: INK, fontSize: 12 }} />
              <YAxis domain={[94, 100]} tick={{ fill: INK, fontSize: 12 }} tickFormatter={(v: number) => `${v}%`} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Line type="monotone" dataKey="compliance" stroke={GREEN} strokeWidth={2} dot={{ fill: GREEN, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Violations table ── */}
      <div>
        <h2 className="mb-3 text-sm font-semibold" style={{ color: NAVY }}>
          Violations ล่าสุด
        </h2>
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
                {["โครงการ", "โมดูล", "ประเภท", "ผู้กระทำ", "ตรวจพบเมื่อ", "สถานะ", "จัดการ"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {violationRows.map((r) => (
                <tr key={r.id} className="border-t transition-colors hover:bg-gray-50" style={{ borderColor: BORDER }}>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
                  <td className="px-4 py-3" style={{ color: AZURE }}>{r.module}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.type}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.actor}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.detectedAt}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${vStatusStyle[r.status]}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="rounded p-1 hover:bg-gray-100"><Eye size={16} style={{ color: INK }} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
