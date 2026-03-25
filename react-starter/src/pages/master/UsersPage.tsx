import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockUsers = [
  { id: "EMP001", name: "สมชาย วงศ์สุวรรณ", email: "somchai@bms.co.th", dept: "IT", position: "Senior Developer", role: "Lead", status: "Active" },
  { id: "EMP002", name: "สุภาพร แก้วมณี", email: "supaporn@bms.co.th", dept: "PMO", position: "Project Manager", role: "PM", status: "Active" },
  { id: "EMP003", name: "ธนากร ศรีสมบัติ", email: "thanakorn@bms.co.th", dept: "Sales", position: "Sales Manager", role: "Executive", status: "Active" },
  { id: "EMP004", name: "พิมพ์ใจ รักษาศิลป์", email: "pimjai@bms.co.th", dept: "Finance", position: "Accountant", role: "Finance", status: "Inactive" },
  { id: "EMP005", name: "อนุชา พัฒนกิจ", email: "anucha@bms.co.th", dept: "IT", position: "Developer", role: "Staff", status: "Active" },
  { id: "EMP006", name: "กนกวรรณ จิตรเจริญ", email: "kanokwan@bms.co.th", dept: "Marketing", position: "Marketing Lead", role: "Marketing", status: "Active" },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(
    (u) =>
      u.name.includes(search) ||
      u.id.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>จัดการผู้ใช้งาน</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการข้อมูลผู้ใช้งานระบบทั้งหมด</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาผู้ใช้งาน..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัสพนักงาน</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อ-นามสกุล</th>
              <th className="px-4 py-3 font-medium text-slate-500">อีเมล</th>
              <th className="px-4 py-3 font-medium text-slate-500">แผนก</th>
              <th className="px-4 py-3 font-medium text-slate-500">ตำแหน่ง</th>
              <th className="px-4 py-3 font-medium text-slate-500">บทบาท</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{u.id}</td>
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{u.name}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{u.email}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{u.dept}</td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{u.position}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50" style={{ color: "#0284C7" }}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      u.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {u.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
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
