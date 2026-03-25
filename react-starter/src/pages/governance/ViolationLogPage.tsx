import { useState } from "react";
import { ChevronDown, Eye } from "lucide-react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── types ───── */
type VStatus = "Open" | "Investigating" | "Resolved" | "Closed";

const statusStyle: Record<VStatus, { bg: string; text: string }> = {
  Open: { bg: "#FFE4E6", text: GOV_RED },
  Investigating: { bg: "#FEF3C7", text: WARNING },
  Resolved: { bg: "#D1FAE5", text: GREEN },
  Closed: { bg: "#F1F5F9", text: "#64748B" },
};

/* ───── mock data ───── */
interface ViolationRow {
  id: string;
  project: string;
  module: string;
  type: string;
  ref: string;
  actor: string;
  detectedAt: string;
  status: VStatus;
  note: string;
}

const rows: ViolationRow[] = [
  { id: "VL-001", project: "โครงการ รพ.พญาไท 2", module: "Activation", type: "Activation โดยไม่มี Workflow", ref: "ACT-0012", actor: "สมชาย ใจดี", detectedAt: "2026-03-22", status: "Open", note: "ตรวจพบจาก auto-check" },
  { id: "VL-002", project: "โครงการ รพ.กรุงเทพ", module: "Donation", type: "Donation ไม่มี Memo", ref: "DON-0005", actor: "สุภาพร วงศ์ดี", detectedAt: "2026-03-20", status: "Open", note: "ส่ง donation ก่อนอนุมัติ memo" },
  { id: "VL-003", project: "โครงการ รพ.รามา", module: "Handover", type: "แก้ไขเอกสารที่ Approved", ref: "MK-0003", actor: "ธนา รักษ์ดี", detectedAt: "2026-03-18", status: "Investigating", note: "กำลังตรวจสอบ" },
  { id: "VL-004", project: "โครงการ รพ.ศิริราช", module: "Visit", type: "Visit ไม่มี Manday", ref: "VS-0022", actor: "วิชัย คงดี", detectedAt: "2026-03-15", status: "Open", note: "ไม่ได้กรอก manday ก่อน submit" },
  { id: "VL-005", project: "โครงการ รพ.จุฬา", module: "Visit", type: "Allocation ไม่ครบ 100%", ref: "VS-0028", actor: "ปรีชา มั่นคง", detectedAt: "2026-03-12", status: "Resolved", note: "แก้ไขเรียบร้อย" },
  { id: "VL-006", project: "โครงการ รพ.ธรรมศาสตร์", module: "Activation", type: "Activation โดยไม่มี Workflow", ref: "ACT-0018", actor: "นภา สุขใจ", detectedAt: "2026-03-10", status: "Closed", note: "ตรวจสอบแล้ว เป็น false positive" },
  { id: "VL-007", project: "โครงการ รพ.เชียงใหม่", module: "Handover", type: "แก้ไขเอกสารที่ Approved", ref: "MK-0008", actor: "กิตติ ดีมาก", detectedAt: "2026-03-08", status: "Resolved", note: "ออก revision ใหม่แล้ว" },
  { id: "VL-008", project: "โครงการ รพ.สงขลา", module: "Donation", type: "Donation ไม่มี Memo", ref: "DON-0011", actor: "อรุณ แสงดี", detectedAt: "2026-03-05", status: "Investigating", note: "รอเอกสารประกอบ" },
  { id: "VL-009", project: "โครงการ รพ.พญาไท 2", module: "Visit", type: "Visit ไม่มี Manday", ref: "VS-0035", actor: "สมชาย ใจดี", detectedAt: "2026-02-28", status: "Closed", note: "แก้ไขเรียบร้อย" },
  { id: "VL-010", project: "โครงการ รพ.กรุงเทพ", module: "Visit", type: "Allocation ไม่ครบ 100%", ref: "VS-0040", actor: "สุภาพร วงศ์ดี", detectedAt: "2026-02-25", status: "Resolved", note: "ปรับ allocation เรียบร้อย" },
];

const modules = ["ทั้งหมด", "Visit", "Activation", "Donation", "Handover"];
const statuses: (VStatus | "ทั้งหมด")[] = ["ทั้งหมด", "Open", "Investigating", "Resolved", "Closed"];

/* ═══════ Component ═══════ */
export default function ViolationLogPage() {
  const [moduleFilter, setModuleFilter] = useState("ทั้งหมด");
  const [statusFilter, setStatusFilter] = useState<VStatus | "ทั้งหมด">("ทั้งหมด");

  const filtered = rows.filter((r) => {
    const matchModule = moduleFilter === "ทั้งหมด" || r.module === moduleFilter;
    const matchStatus = statusFilter === "ทั้งหมด" || r.status === statusFilter;
    return matchModule && matchStatus;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        Violation Log
      </h1>

      {/* ── Filters ── */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: BORDER }}
          >
            {modules.map((m) => (
              <option key={m} value={m}>{m === "ทั้งหมด" ? "Module ทั้งหมด" : m}</option>
            ))}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as VStatus | "ทั้งหมด")}
            className="appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: BORDER }}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s === "ทั้งหมด" ? "สถานะทั้งหมด" : s}</option>
            ))}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <label>จาก</label>
          <input type="date" className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: BORDER }} defaultValue="2026-02-01" />
          <label>ถึง</label>
          <input type="date" className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: BORDER }} defaultValue="2026-03-25" />
        </div>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["ID", "โครงการ", "โมดูล", "ประเภท Violation", "อ้างอิง", "ผู้กระทำ", "ตรวจพบ", "สถานะ", "หมายเหตุ"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const st = statusStyle[r.status];
              return (
                <tr key={r.id} className="border-t transition-colors hover:bg-gray-50" style={{ borderColor: BORDER }}>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: INK }}>{r.id}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
                  <td className="px-4 py-3" style={{ color: AZURE }}>{r.module}</td>
                  <td className="px-4 py-3 font-medium" style={{ color: INK }}>{r.type}</td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: AZURE }}>{r.ref}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.actor}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.detectedAt}</td>
                  <td className="px-4 py-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{ backgroundColor: st.bg, color: st.text }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-[200px] truncate" style={{ color: INK }} title={r.note}>
                    {r.note}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
