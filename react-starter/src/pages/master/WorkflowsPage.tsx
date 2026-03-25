import { useState } from "react";
import { Search, Plus, Pencil, Eye } from "lucide-react";

const mockWorkflows = [
  { name: "Approval MK ทั่วไป", product: "HIS", requestType: "Marketing", steps: 3, priority: "ปกติ", status: "Active" },
  { name: "Approval MK พิเศษ (>100K)", product: "HIS", requestType: "Marketing", steps: 5, priority: "สูง", status: "Active" },
  { name: "Approval Memo โครงการ", product: "ทุกผลิตภัณฑ์", requestType: "Memo", steps: 4, priority: "ปกติ", status: "Active" },
  { name: "Approval ค่าใช้จ่าย Visit", product: "RIS", requestType: "Visit Cost", steps: 2, priority: "ต่ำ", status: "Active" },
  { name: "Approval ส่วนลดพิเศษ", product: "ทุกผลิตภัณฑ์", requestType: "Discount", steps: 4, priority: "สูง", status: "Inactive" },
];

export default function WorkflowsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockWorkflows.filter(
    (w) =>
      w.name.includes(search) ||
      w.product.includes(search) ||
      w.requestType.toLowerCase().includes(search.toLowerCase())
  );

  const priorityStyle = (priority: string) => {
    switch (priority) {
      case "สูง":
        return "bg-rose-50 text-rose-700";
      case "ปกติ":
        return "bg-sky-50 text-sky-700";
      case "ต่ำ":
        return "bg-slate-100 text-slate-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "#1E293B" }}>เทมเพลต Approval Workflow</h1>
        <p className="text-sm mt-1" style={{ color: "#334155" }}>จัดการเทมเพลตขั้นตอนการอนุมัติ</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาเทมเพลต..."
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
              <th className="px-4 py-3 font-medium text-slate-500">ชื่อเทมเพลต</th>
              <th className="px-4 py-3 font-medium text-slate-500">ผลิตภัณฑ์</th>
              <th className="px-4 py-3 font-medium text-slate-500">ประเภทคำขอ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จำนวนขั้นตอน</th>
              <th className="px-4 py-3 font-medium text-slate-500">ลำดับความสำคัญ</th>
              <th className="px-4 py-3 font-medium text-slate-500">สถานะ</th>
              <th className="px-4 py-3 font-medium text-slate-500">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "#E2E8F0" }}>
            {filtered.map((w, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium" style={{ color: "#1E293B" }}>{w.name}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50" style={{ color: "#0284C7" }}>
                    {w.product}
                  </span>
                </td>
                <td className="px-4 py-3" style={{ color: "#334155" }}>{w.requestType}</td>
                <td className="px-4 py-3 text-center" style={{ color: "#334155" }}>{w.steps} ขั้นตอน</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityStyle(w.priority)}`}>
                    {w.priority}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      w.status === "Active"
                        ? "bg-teal-50 text-teal-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {w.status === "Active" ? "ใช้งาน" : "ปิดใช้งาน"}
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
