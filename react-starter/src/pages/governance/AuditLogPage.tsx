import { useState } from "react";
import { ChevronDown } from "lucide-react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── types ───── */
type ActionType = "CREATE" | "UPDATE" | "APPROVE" | "EXPORT" | "LOGIN";

const actionStyle: Record<ActionType, { bg: string; text: string }> = {
  CREATE: { bg: "#DBEAFE", text: AZURE },
  UPDATE: { bg: "#FEF3C7", text: WARNING },
  APPROVE: { bg: "#D1FAE5", text: GREEN },
  EXPORT: { bg: "#E0E7FF", text: "#4338CA" },
  LOGIN: { bg: "#F1F5F9", text: INK },
};

/* ───── mock data ───── */
interface AuditRow {
  id: string;
  timestamp: string;
  user: string;
  module: string;
  action: ActionType;
  ref: string;
  ip: string;
}

const rows: AuditRow[] = [
  { id: "A01", timestamp: "2026-03-25 09:15:32", user: "สมชาย ใจดี", module: "Visit", action: "CREATE", ref: "VS-0045", ip: "10.0.1.101" },
  { id: "A02", timestamp: "2026-03-25 09:12:10", user: "สุภาพร วงศ์ดี", module: "Handover", action: "APPROVE", ref: "MK-0012", ip: "10.0.1.102" },
  { id: "A03", timestamp: "2026-03-25 08:58:45", user: "ธนา รักษ์ดี", module: "Donation", action: "UPDATE", ref: "DON-0015", ip: "10.0.1.103" },
  { id: "A04", timestamp: "2026-03-25 08:45:00", user: "วิชัย คงดี", module: "Activation", action: "CREATE", ref: "ACT-0020", ip: "10.0.1.104" },
  { id: "A05", timestamp: "2026-03-25 08:30:22", user: "admin", module: "System", action: "LOGIN", ref: "—", ip: "10.0.1.1" },
  { id: "A06", timestamp: "2026-03-24 17:45:10", user: "ปรีชา มั่นคง", module: "Report", action: "EXPORT", ref: "RPT-COST-001", ip: "10.0.1.105" },
  { id: "A07", timestamp: "2026-03-24 16:22:38", user: "สมชาย ใจดี", module: "Visit", action: "UPDATE", ref: "VS-0042", ip: "10.0.1.101" },
  { id: "A08", timestamp: "2026-03-24 15:10:05", user: "นภา สุขใจ", module: "Handover", action: "CREATE", ref: "MK-0013", ip: "10.0.1.106" },
  { id: "A09", timestamp: "2026-03-24 14:30:50", user: "กิตติ ดีมาก", module: "Activation", action: "APPROVE", ref: "ACT-0018", ip: "10.0.1.107" },
  { id: "A10", timestamp: "2026-03-24 13:15:28", user: "อรุณ แสงดี", module: "Donation", action: "EXPORT", ref: "DON-RPT-003", ip: "10.0.1.108" },
  { id: "A11", timestamp: "2026-03-24 10:05:12", user: "สุภาพร วงศ์ดี", module: "Cost", action: "CREATE", ref: "EXP-0010", ip: "10.0.1.102" },
  { id: "A12", timestamp: "2026-03-24 09:00:00", user: "admin", module: "System", action: "LOGIN", ref: "—", ip: "10.0.1.1" },
];

const allModules = ["ทั้งหมด", ...Array.from(new Set(rows.map((r) => r.module)))];
const allActions: (ActionType | "ทั้งหมด")[] = ["ทั้งหมด", "CREATE", "UPDATE", "APPROVE", "EXPORT", "LOGIN"];
const allUsers = ["ทั้งหมด", ...Array.from(new Set(rows.map((r) => r.user)))];

/* ═══════ Component ═══════ */
export default function AuditLogPage() {
  const [moduleFilter, setModuleFilter] = useState("ทั้งหมด");
  const [actionFilter, setActionFilter] = useState<ActionType | "ทั้งหมด">("ทั้งหมด");
  const [userFilter, setUserFilter] = useState("ทั้งหมด");

  const filtered = rows.filter((r) => {
    const mM = moduleFilter === "ทั้งหมด" || r.module === moduleFilter;
    const mA = actionFilter === "ทั้งหมด" || r.action === actionFilter;
    const mU = userFilter === "ทั้งหมด" || r.user === userFilter;
    return mM && mA && mU;
  });

  const SelectFilter = ({
    value,
    onChange,
    options,
    allLabel,
  }: {
    value: string;
    onChange: (v: string) => void;
    options: string[];
    allLabel: string;
  }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2"
        style={{ borderColor: BORDER }}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o === "ทั้งหมด" ? allLabel : o}
          </option>
        ))}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        Audit Log
      </h1>

      {/* ── Filters ── */}
      <div className="flex flex-wrap items-center gap-3">
        <SelectFilter value={moduleFilter} onChange={setModuleFilter} options={allModules} allLabel="Module ทั้งหมด" />
        <SelectFilter value={actionFilter} onChange={(v) => setActionFilter(v as ActionType | "ทั้งหมด")} options={allActions as string[]} allLabel="Action ทั้งหมด" />
        <SelectFilter value={userFilter} onChange={setUserFilter} options={allUsers} allLabel="ผู้ใช้ทั้งหมด" />

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <label>จาก</label>
          <input type="date" className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: BORDER }} defaultValue="2026-03-01" />
          <label>ถึง</label>
          <input type="date" className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: BORDER }} defaultValue="2026-03-25" />
        </div>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["เวลา", "ผู้ใช้", "โมดูล", "Action", "อ้างอิง", "IP Address"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const ast = actionStyle[r.action];
              return (
                <tr key={r.id} className="border-t transition-colors hover:bg-gray-50" style={{ borderColor: BORDER }}>
                  <td className="px-4 py-3 font-mono text-xs whitespace-nowrap" style={{ color: INK }}>
                    {r.timestamp}
                  </td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.user}</td>
                  <td className="px-4 py-3" style={{ color: AZURE }}>{r.module}</td>
                  <td className="px-4 py-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{ backgroundColor: ast.bg, color: ast.text }}
                    >
                      {r.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: INK }}>{r.ref}</td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: INK }}>{r.ip}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
