import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockPackages = [
  { id: "PKG001", name: "HIS Standard", product: "HIS", revisitQuota: 12, warranty: 12, status: "Active" },
  { id: "PKG002", name: "HIS Premium", product: "HIS", revisitQuota: 24, warranty: 24, status: "Active" },
  { id: "PKG003", name: "RIS Basic", product: "RIS", revisitQuota: 8, warranty: 12, status: "Active" },
  { id: "PKG004", name: "LIS Standard", product: "LIS", revisitQuota: 10, warranty: 12, status: "Active" },
  { id: "PKG005", name: "EMR Enterprise", product: "EMR", revisitQuota: 20, warranty: 24, status: "Inactive" },
  { id: "PKG006", name: "Pharmacy Basic", product: "Pharmacy", revisitQuota: 6, warranty: 12, status: "Active" },
];

export default function PackagesPage() {
  const [search, setSearch] = useState("");

  const filtered = mockPackages.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>แพ็กเกจ</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการแพ็กเกจของผลิตภัณฑ์</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาแพ็กเกจ..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัสแพ็กเกจ</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อแพ็กเกจ</th>
              <th className="px-4 py-3 font-medium text-slate-500">ผลิตภัณฑ์</th>
              <th className="px-4 py-3 font-medium text-slate-500">Revisit Quota</th>
              <th className="px-4 py-3 font-medium text-slate-500">ประกัน(เดือน)</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{p.id}</td>
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{p.name}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50" style={{ color: "#0284C7" }}>
                    {p.product}
                  </span>
                </td>
                <td className="px-4 py-3 text-center" style={{ color: "#334155" }}>{p.revisitQuota} ครั้ง</td>
                <td className="px-4 py-3 text-center" style={{ color: "#334155" }}>{p.warranty} เดือน</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      p.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {p.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
                  </span>
                </td>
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
