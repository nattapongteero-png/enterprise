import { useState } from "react";
import { Search, Plus, Eye, Edit, ChevronDown } from "lucide-react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";

/* ───── types ───── */
type WorkflowStatus = "Draft" | "Submitted" | "Approved" | "Rejected";
type PaymentStatus = "Unpaid" | "Partial" | "Paid";

const wfStyle: Record<WorkflowStatus, string> = {
  Draft: "bg-gray-100 text-gray-600",
  Submitted: "bg-blue-100 text-blue-700",
  Approved: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-red-100 text-red-700",
};

const payStyle: Record<PaymentStatus, string> = {
  Unpaid: "bg-red-50 text-red-600",
  Partial: "bg-amber-50 text-amber-700",
  Paid: "bg-emerald-50 text-emerald-700",
};

/* ───── mock data ───── */
interface ExpenseRow {
  id: string;
  no: string;
  project: string;
  visitRef: string;
  date: string;
  amount: number;
  wfStatus: WorkflowStatus;
  payStatus: PaymentStatus;
}

const rows: ExpenseRow[] = [
  { id: "1", no: "EXP-2026-0001", project: "โครงการ รพ.พญาไท 2", visitRef: "V-0012", date: "2026-01-10", amount: 45000, wfStatus: "Approved", payStatus: "Paid" },
  { id: "2", no: "EXP-2026-0002", project: "โครงการ รพ.กรุงเทพ", visitRef: "V-0015", date: "2026-01-18", amount: 120000, wfStatus: "Submitted", payStatus: "Unpaid" },
  { id: "3", no: "EXP-2026-0003", project: "โครงการ รพ.รามา", visitRef: "V-0020", date: "2026-02-01", amount: 78500, wfStatus: "Approved", payStatus: "Partial" },
  { id: "4", no: "EXP-2026-0004", project: "โครงการ รพ.ศิริราช", visitRef: "V-0022", date: "2026-02-14", amount: 60000, wfStatus: "Draft", payStatus: "Unpaid" },
  { id: "5", no: "EXP-2026-0005", project: "โครงการ รพ.จุฬา", visitRef: "V-0028", date: "2026-02-20", amount: 35000, wfStatus: "Rejected", payStatus: "Unpaid" },
  { id: "6", no: "EXP-2026-0006", project: "โครงการ รพ.ธรรมศาสตร์", visitRef: "V-0031", date: "2026-03-01", amount: 92000, wfStatus: "Approved", payStatus: "Paid" },
  { id: "7", no: "EXP-2026-0007", project: "โครงการ รพ.เชียงใหม่", visitRef: "V-0035", date: "2026-03-10", amount: 54000, wfStatus: "Submitted", payStatus: "Unpaid" },
  { id: "8", no: "EXP-2026-0008", project: "โครงการ รพ.สงขลา", visitRef: "V-0038", date: "2026-03-18", amount: 180000, wfStatus: "Draft", payStatus: "Unpaid" },
];

const fmt = (n: number) => n.toLocaleString("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 });

/* ═══════ Component ═══════ */
export default function ExpenseListPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<WorkflowStatus | "all">("all");

  const filtered = rows.filter((r) => {
    const matchSearch =
      r.no.toLowerCase().includes(search.toLowerCase()) ||
      r.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.wfStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        ค่าใช้จ่าย
      </h1>

      {/* ── Action bar ── */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาเลขที่ / โครงการ..."
            className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: BORDER }}
          />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as WorkflowStatus | "all")}
            className="appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: BORDER }}
          >
            <option value="all">สถานะทั้งหมด</option>
            <option value="Draft">Draft</option>
            <option value="Submitted">Submitted</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <button
          className="ml-auto flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          style={{ backgroundColor: AZURE }}
        >
          <Plus size={16} />
          สร้างรายการค่าใช้จ่าย
        </button>
      </div>

      {/* ── Stats cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "ทั้งหมด", value: "฿2,800,000", color: NAVY },
          { label: "เดือนนี้", value: "฿450,000", color: AZURE },
          { label: "รออนุมัติ", value: "฿180,000", color: WARNING },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border bg-white p-5 shadow-sm"
            style={{ borderColor: BORDER }}
          >
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-1 text-2xl font-bold" style={{ color: c.color }}>
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["เลขที่", "โครงการ", "อ้างอิง Visit", "วันที่", "จำนวนเงินรวม", "สถานะ Workflow", "สถานะจ่ายเงิน", "จัดการ"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-t transition-colors hover:bg-gray-50" style={{ borderColor: BORDER }}>
                <td className="px-4 py-3 font-mono whitespace-nowrap" style={{ color: INK }}>{r.no}</td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
                <td className="px-4 py-3 font-mono" style={{ color: AZURE }}>{r.visitRef}</td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.date}</td>
                <td className="px-4 py-3 text-right font-medium" style={{ color: INK }}>{fmt(r.amount)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${wfStyle[r.wfStatus]}`}>{r.wfStatus}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${payStyle[r.payStatus]}`}>{r.payStatus}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="rounded p-1 hover:bg-gray-100" title="ดู"><Eye size={16} style={{ color: INK }} /></button>
                    {r.wfStatus === "Draft" && (
                      <button className="rounded p-1 hover:bg-gray-100" title="แก้ไข"><Edit size={16} style={{ color: AZURE }} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
