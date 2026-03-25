import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockItems = [
  { id: "ITM001", name: "เครื่องพิมพ์ Thermal", type: "ของแถม", unit: "เครื่อง", cost: 12000, status: "Active" },
  { id: "ITM002", name: "เครื่องอ่านบาร์โค้ด", type: "ของแถม", unit: "เครื่อง", cost: 3500, status: "Active" },
  { id: "ITM003", name: "UPS 1000VA", type: "ของแถม", unit: "เครื่อง", cost: 4500, status: "Active" },
  { id: "ITM004", name: "คอมพิวเตอร์ตั้งโต๊ะ", type: "บริจาค", unit: "ชุด", cost: 25000, status: "Active" },
  { id: "ITM005", name: "จอมอนิเตอร์ 24 นิ้ว", type: "บริจาค", unit: "จอ", cost: 6500, status: "Inactive" },
  { id: "ITM006", name: "เราเตอร์ WiFi", type: "ของแถม", unit: "เครื่อง", cost: 2800, status: "Active" },
];

export default function ItemCatalogPage() {
  const [search, setSearch] = useState("");

  const filtered = mockItems.filter(
    (i) =>
      i.name.includes(search) ||
      i.id.toLowerCase().includes(search.toLowerCase()) ||
      i.type.includes(search)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>รายการสินค้า (ของแถม/บริจาค)</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการรายการสินค้าของแถมและบริจาค</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหารายการ..."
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
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อรายการ</th>
              <th className="px-4 py-3 font-medium text-slate-500">ประเภท</th>
              <th className="px-4 py-3 font-medium text-slate-500">หน่วย</th>
              <th className="px-4 py-3 font-medium text-slate-500 text-right">ต้นทุนมาตรฐาน(฿)</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: "#334155" }}>{i.id}</td>
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{i.name}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      i.type === "ของแถม" ? "bg-sky-50 text-sky-700" : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {i.type}
                  </span>
                </td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{i.unit}</td>
                <td className="px-4 py-3 text-right font-mono" style={{ color: "#334155" }}>
                  {i.cost.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      i.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {i.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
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
