import { Search } from "lucide-react";
import { useState } from "react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── types ───── */
type BondStatus = "Active" | "Expiring" | "Returned" | "Claimed";

const statusStyle: Record<BondStatus, { bg: string; text: string }> = {
  Active: { bg: "#D1FAE5", text: GREEN },
  Expiring: { bg: "#FEF3C7", text: WARNING },
  Returned: { bg: "#F1F5F9", text: "#64748B" },
  Claimed: { bg: "#FFE4E6", text: GOV_RED },
};

/* ───── mock data ───── */
interface BondRow {
  id: string;
  hospital: string;
  contract: string;
  lgNo: string;
  bank: string;
  amount: number;
  startDate: string;
  endDate: string;
  status: BondStatus;
  expectedReturn: string;
}

const rows: BondRow[] = [
  { id: "1", hospital: "รพ.พญาไท 2", contract: "CT-2025-001", lgNo: "LG-BBL-001", bank: "กรุงเทพ", amount: 1200000, startDate: "2025-06-01", endDate: "2027-06-01", status: "Active", expectedReturn: "2027-07-01" },
  { id: "2", hospital: "รพ.กรุงเทพ", contract: "CT-2025-002", lgNo: "LG-SCB-002", bank: "ไทยพาณิชย์", amount: 850000, startDate: "2025-08-15", endDate: "2026-08-15", status: "Active", expectedReturn: "2026-09-15" },
  { id: "3", hospital: "รพ.รามา", contract: "CT-2024-010", lgNo: "LG-KTB-003", bank: "กรุงไทย", amount: 950000, startDate: "2024-03-01", endDate: "2026-03-01", status: "Returned", expectedReturn: "2026-04-01" },
  { id: "4", hospital: "รพ.ศิริราช", contract: "CT-2025-005", lgNo: "LG-BBL-004", bank: "กรุงเทพ", amount: 600000, startDate: "2025-10-01", endDate: "2026-04-01", status: "Expiring", expectedReturn: "2026-05-01" },
  { id: "5", hospital: "รพ.จุฬา", contract: "CT-2024-008", lgNo: "LG-SCB-005", bank: "ไทยพาณิชย์", amount: 1100000, startDate: "2024-06-01", endDate: "2026-06-01", status: "Active", expectedReturn: "2026-07-01" },
  { id: "6", hospital: "รพ.ธรรมศาสตร์", contract: "CT-2025-003", lgNo: "LG-KTB-006", bank: "กรุงไทย", amount: 500000, startDate: "2025-01-15", endDate: "2026-04-15", status: "Expiring", expectedReturn: "2026-05-15" },
];

const fmt = (n: number) =>
  n.toLocaleString("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 });

/* ═══════ Component ═══════ */
export default function GuaranteePage() {
  const [search, setSearch] = useState("");

  const filtered = rows.filter(
    (r) =>
      r.hospital.toLowerCase().includes(search.toLowerCase()) ||
      r.lgNo.toLowerCase().includes(search.toLowerCase())
  );

  const totalAmount = rows.reduce((s, r) => s + r.amount, 0);
  const activeCount = rows.filter((r) => r.status === "Active").length;
  const expiringCount = rows.filter((r) => r.status === "Expiring").length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        เงินค้ำประกัน / Bond Tracking
      </h1>

      {/* ── Stats ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "วงเงินรวม", value: fmt(totalAmount), color: NAVY },
          { label: "Active", value: String(activeCount), color: GREEN },
          { label: "ใกล้หมดอายุ", value: String(expiringCount), color: WARNING },
        ].map((c) => (
          <div key={c.label} className="rounded-xl border bg-white p-5 shadow-sm" style={{ borderColor: BORDER }}>
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-1 text-2xl font-bold" style={{ color: c.color }}>{c.value}</p>
          </div>
        ))}
      </div>

      {/* ── Search ── */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาโรงพยาบาล / เลข LG..."
          className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: BORDER }}
        />
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["โรงพยาบาล", "สัญญา", "เลข LG", "ธนาคาร", "จำนวนเงิน", "วันเริ่ม", "วันสิ้นสุด", "สถานะ", "วันที่คาดคืน"].map(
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
                  <td className="px-4 py-3 font-medium" style={{ color: INK }}>{r.hospital}</td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: AZURE }}>{r.contract}</td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: INK }}>{r.lgNo}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.bank}</td>
                  <td className="px-4 py-3 text-right font-medium" style={{ color: INK }}>{fmt(r.amount)}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.startDate}</td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.endDate}</td>
                  <td className="px-4 py-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{ backgroundColor: st.bg, color: st.text }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3" style={{ color: INK }}>{r.expectedReturn}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
