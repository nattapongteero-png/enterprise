import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockRates = [
  { level: "Manager", product: "HIS", rate: 8000, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "Manager", product: "RIS", rate: 8000, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "PM", product: "HIS", rate: 6000, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "PM", product: "LIS", rate: 6000, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "Lead", product: "HIS", rate: 4500, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "Lead", product: "EMR", rate: 4500, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "Staff", product: "HIS", rate: 3000, startDate: "01/01/2569", endDate: "31/12/2569" },
  { level: "Staff", product: "RIS", rate: 3000, startDate: "01/01/2569", endDate: "31/12/2569" },
];

export default function MandayRatesPage() {
  const [search, setSearch] = useState("");

  const filtered = mockRates.filter(
    (r) =>
      r.level.toLowerCase().includes(search.toLowerCase()) ||
      r.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>อัตรา Manday</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการอัตราค่าบริการต่อวันตามระดับและผลิตภัณฑ์</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาอัตรา..."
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
              <th className="px-4 py-3 font-medium text-slate-500">ระดับ</th>
              <th className="px-4 py-3 font-medium text-slate-500">ผลิตภัณฑ์</th>
              <th className="px-4 py-3 font-medium text-slate-500 text-right">อัตรา/วัน(฿)</th>
              <th className="px-4 py-3 font-medium text-slate-500">วันที่เริ่ม</th>
              <th className="px-4 py-3 font-medium text-slate-500">วันที่สิ้นสุด</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{r.level}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50" style={{ color: "#0284C7" }}>
                    {r.product}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono" style={{ color: "#334155" }}>
                  {r.rate.toLocaleString()}
                </td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{r.startDate}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{r.endDate}</td>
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
