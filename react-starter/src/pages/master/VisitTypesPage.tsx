import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockVisitTypes = [
  { id: "VT001", name: "INSTALL", description: "ติดตั้งระบบครั้งแรก", countQuota: false, status: "Active" },
  { id: "VT002", name: "REVISIT", description: "เข้าเยี่ยมตามรอบ Revisit", countQuota: true, status: "Active" },
  { id: "VT003", name: "EMERGENCY", description: "แก้ไขปัญหาเร่งด่วน", countQuota: false, status: "Active" },
  { id: "VT004", name: "SUPPORT", description: "สนับสนุนทั่วไป", countQuota: true, status: "Active" },
  { id: "VT005", name: "INCIDENT_BUG", description: "แก้ไข Bug / Incident", countQuota: false, status: "Inactive" },
];

export default function VisitTypesPage() {
  const [search, setSearch] = useState("");

  const filtered = mockVisitTypes.filter(
    (v) =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.description.includes(search) ||
      v.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>ประเภท Visit / Service Case</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการประเภทการเข้าเยี่ยมและ Service Case</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาประเภท..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัส</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อประเภท</th>
              <th className="px-4 py-3 font-medium text-slate-500">คำอธิบาย</th>
              <th className="px-4 py-3 font-medium text-slate-500">นับ Quota</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{v.id}</td>
                <td className="px-4 py-3 font-medium font-mono" style={{ color: "#1E293B" }}>{v.name}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{v.description}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      v.countQuota ? "bg-teal-50 text-teal-700" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {v.countQuota ? "นับ" : "ไม่นับ"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      v.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {v.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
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
