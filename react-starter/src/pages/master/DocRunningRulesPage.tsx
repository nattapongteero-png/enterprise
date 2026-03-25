import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockRules = [
  { docType: "MK (Marketing)", format: "BMS-MK{YY}-{XXXX}", example: "BMS-MK69-0001", yearBE: 2569, lastNumber: 42 },
  { docType: "MEMO (บันทึกข้อความ)", format: "BMS-MEMO{YY}-{XXXX}", example: "BMS-MEMO69-0001", yearBE: 2569, lastNumber: 18 },
  { docType: "QT (ใบเสนอราคา)", format: "BMS-QT{YY}-{XXXX}", example: "BMS-QT69-0001", yearBE: 2569, lastNumber: 56 },
  { docType: "PO (ใบสั่งซื้อ)", format: "BMS-PO{YY}-{XXXX}", example: "BMS-PO69-0001", yearBE: 2569, lastNumber: 31 },
  { docType: "INV (ใบแจ้งหนี้)", format: "BMS-INV{YY}-{XXXX}", example: "BMS-INV69-0001", yearBE: 2569, lastNumber: 27 },
  { docType: "SR (Service Request)", format: "BMS-SR{YY}-{XXXX}", example: "BMS-SR69-0001", yearBE: 2569, lastNumber: 89 },
];

export default function DocRunningRulesPage() {
  const [search, setSearch] = useState("");

  const filtered = mockRules.filter(
    (r) =>
      r.docType.toLowerCase().includes(search.toLowerCase()) ||
      r.format.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>กฎเลขที่เอกสาร</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการรูปแบบและกฎการออกเลขที่เอกสาร</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาประเภทเอกสาร..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-sky-500"
            style={{ borderColor: "#E2E8F0" }}
          />
        </div>
        <button
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
          style={{ backgroundColor: "#0284C7" }}
        >
          <Plus className="w-4 h-4" />
          เพิ่มข้อมูล
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: "1px solid #E2E8F0" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left">
              <th className="px-4 py-3 font-medium text-slate-500">ประเภทเอกสาร</th>
              <th className="px-4 py-3 font-medium text-slate-500">รูปแบบ</th>
              <th className="px-4 py-3 font-medium text-slate-500">ตัวอย่าง</th>
              <th className="px-4 py-3 font-medium text-slate-500">ปีล่าสุด(พ.ศ.)</th>
              <th className="px-4 py-3 font-medium text-slate-500">เลขล่าสุด</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{r.docType}</td>
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{r.format}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium font-mono bg-sky-50" style={{ color: "#0284C7" }}>
                    {r.example}
                  </span>
                </td>
                <td className="px-4 py-3 text-center" style={{ color: "#334155" }}>{r.yearBE}</td>
                <td className="px-4 py-3 text-center font-mono" style={{ color: "#334155" }}>{r.lastNumber}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-md hover:bg-slate-100 transition-colors" style={{ color: "#334155" }}>
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-slate-100 transition-colors" style={{ color: "#334155" }}>
                      <Pencil className="w-4 h-4" />
                    </button>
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
