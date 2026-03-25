import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockRoles = [
  { id: "ROLE001", name: "Executive", users: 3 },
  { id: "ROLE002", name: "PMO", users: 5 },
  { id: "ROLE003", name: "PM", users: 8 },
  { id: "ROLE004", name: "Lead", users: 6 },
  { id: "ROLE005", name: "Staff", users: 24 },
  { id: "ROLE006", name: "Marketing", users: 4 },
  { id: "ROLE007", name: "Finance", users: 3 },
  { id: "ROLE008", name: "IT Admin", users: 2 },
];

export default function RolesPage() {
  const [search, setSearch] = useState("");

  const filtered = mockRoles.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>บทบาทและสิทธิ์</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการบทบาทและสิทธิ์การเข้าถึงของผู้ใช้งาน</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาบทบาท..."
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
              <th className="px-4 py-3 font-medium text-slate-500">รหัสบทบาท</th>
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อบทบาท</th>
              <th className="px-4 py-3 font-medium text-slate-500">จำนวนผู้ใช้</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{r.id}</td>
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{r.name}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100" style={{ color: "#334155" }}>
                    {r.users} คน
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
