import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockProducts = [
  { id: "PRD001", name: "HIS - Hospital Information System", packages: 4, status: "Active" },
  { id: "PRD002", name: "RIS - Radiology Information System", packages: 3, status: "Active" },
  { id: "PRD003", name: "LIS - Laboratory Information System", packages: 3, status: "Active" },
  { id: "PRD004", name: "EMR - Electronic Medical Record", packages: 2, status: "Active" },
  { id: "PRD005", name: "Pharmacy Management System", packages: 2, status: "Inactive" },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>ผลิตภัณฑ์</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการข้อมูลผลิตภัณฑ์ทั้งหมดในระบบ</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาผลิตภัณฑ์..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัสผลิตภัณฑ์</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อผลิตภัณฑ์</th>
              <th className="px-4 py-3 font-medium text-slate-500">จำนวนแพ็กเกจ</th>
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
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100" style={{ color: "#334155" }}>
                    {p.packages} แพ็กเกจ
                  </span>
                </td>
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
