import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockCustomers = [
  { id: "CUS001", name: "โรงพยาบาลกรุงเทพ", province: "กรุงเทพมหานคร", contact: "นพ.สมศักดิ์ เจริญสุข", status: "Active" },
  { id: "CUS002", name: "โรงพยาบาลเชียงใหม่ราม", province: "เชียงใหม่", contact: "คุณวิภา สุขสมบูรณ์", status: "Active" },
  { id: "CUS003", name: "โรงพยาบาลสงขลานครินทร์", province: "สงขลา", contact: "คุณพิชัย ศรีทอง", status: "Active" },
  { id: "CUS004", name: "โรงพยาบาลขอนแก่น", province: "ขอนแก่น", contact: "คุณสมหมาย วงศ์ดี", status: "Inactive" },
  { id: "CUS005", name: "โรงพยาบาลราชวิถี", province: "กรุงเทพมหานคร", contact: "คุณนภัส แสงจันทร์", status: "Active" },
  { id: "CUS006", name: "โรงพยาบาลพระรามเก้า", province: "กรุงเทพมหานคร", contact: "คุณอภิชาติ มั่นคง", status: "Active" },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockCustomers.filter(
    (c) =>
      c.name.includes(search) ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.province.includes(search)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>ลูกค้า / โรงพยาบาล</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการข้อมูลลูกค้าและโรงพยาบาล</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาลูกค้า..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัสลูกค้า</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อลูกค้า/โรงพยาบาล</th>
              <th className="px-4 py-3 font-medium text-slate-500">จังหวัด</th>
              <th className="px-4 py-3 font-medium text-slate-500">ผู้ติดต่อ</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{c.id}</td>
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{c.name}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{c.province}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{c.contact}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      c.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {c.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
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
