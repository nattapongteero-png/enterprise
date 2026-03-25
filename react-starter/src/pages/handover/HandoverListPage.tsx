import { useState } from "react";
import {
  Search,
  Plus,
  Lock,
  FileDown,
  RotateCcw,
  Eye,
  Edit,
  Info,
  CheckCircle,
  XCircle,
} from "lucide-react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const LOCKED_BG = "#E2E8F0";

/* ───── status helpers ───── */
type DocStatus = "Draft" | "Submitted" | "Approved" | "Locked";

const statusStyle: Record<DocStatus, string> = {
  Draft: "bg-gray-100 text-gray-600",
  Submitted: "bg-blue-100 text-blue-700",
  Approved: "bg-emerald-100 text-emerald-700",
  Locked: "bg-gray-200 text-gray-500",
};

/* ───── mock data ───── */
interface HandoverRow {
  id: string;
  mkNo: string;
  project: string;
  type: string;
  version: number;
  createdAt: string;
  approvedAt: string | null;
  status: DocStatus;
}

const mainRows: HandoverRow[] = [
  { id: "1", mkNo: "BMS-MK69-0001", project: "โครงการ รพ.พญาไท 2", type: "เปิดใหม่", version: 1, createdAt: "2026-01-10", approvedAt: "2026-01-15", status: "Approved" },
  { id: "2", mkNo: "BMS-MK69-0002", project: "โครงการ รพ.กรุงเทพ", type: "ต่อสัญญา", version: 1, createdAt: "2026-01-18", approvedAt: null, status: "Draft" },
  { id: "3", mkNo: "BMS-MK69-0003", project: "โครงการ รพ.รามา", type: "เปิดใหม่", version: 2, createdAt: "2026-02-01", approvedAt: "2026-02-10", status: "Locked" },
  { id: "4", mkNo: "BMS-MK69-0004", project: "โครงการ รพ.ศิริราช", type: "เปิดใหม่", version: 1, createdAt: "2026-02-14", approvedAt: null, status: "Submitted" },
  { id: "5", mkNo: "BMS-MK69-0005", project: "โครงการ รพ.จุฬา", type: "ต่อสัญญา", version: 1, createdAt: "2026-03-01", approvedAt: "2026-03-08", status: "Approved" },
  { id: "6", mkNo: "BMS-MK69-0006", project: "โครงการ รพ.ธรรมศาสตร์", type: "เปิดใหม่", version: 1, createdAt: "2026-03-15", approvedAt: null, status: "Draft" },
];

const integrationRows = [
  { id: "I1", mkNo: "BMS-INT69-0001", project: "โครงการ รพ.พญาไท 2", type: "Integration", createdAt: "2026-01-12", status: "Approved" as DocStatus },
  { id: "I2", mkNo: "BMS-INT69-0002", project: "โครงการ รพ.กรุงเทพ", type: "Activation", createdAt: "2026-01-20", status: "Draft" as DocStatus },
  { id: "I3", mkNo: "BMS-INT69-0003", project: "โครงการ รพ.รามา", type: "Integration", createdAt: "2026-02-05", status: "Submitted" as DocStatus },
  { id: "I4", mkNo: "BMS-INT69-0004", project: "โครงการ รพ.ศิริราช", type: "Activation", createdAt: "2026-02-18", status: "Locked" as DocStatus },
  { id: "I5", mkNo: "BMS-INT69-0005", project: "โครงการ รพ.จุฬา", type: "Integration", createdAt: "2026-03-05", status: "Approved" as DocStatus },
];

const donationRows = [
  { id: "D1", mkNo: "BMS-DON69-0001", project: "โครงการ รพ.พญาไท 2", type: "Donation", createdAt: "2026-01-14", status: "Approved" as DocStatus },
  { id: "D2", mkNo: "BMS-DON69-0002", project: "โครงการ รพ.กรุงเทพ", type: "Donation", createdAt: "2026-02-22", status: "Draft" as DocStatus },
  { id: "D3", mkNo: "BMS-DON69-0003", project: "โครงการ รพ.รามา", type: "Donation", createdAt: "2026-03-10", status: "Submitted" as DocStatus },
];

const approvalRows = [
  { id: "A1", mkNo: "BMS-MK69-0004", project: "โครงการ รพ.ศิริราช", type: "เปิดใหม่", submittedBy: "สมชาย ใจดี", submittedAt: "2026-02-14" },
  { id: "A2", mkNo: "BMS-INT69-0003", project: "โครงการ รพ.รามา", type: "Integration", submittedBy: "สุภาพร วงศ์ดี", submittedAt: "2026-02-05" },
  { id: "A3", mkNo: "BMS-DON69-0003", project: "โครงการ รพ.รามา", type: "Donation", submittedBy: "ธนา รักษ์ดี", submittedAt: "2026-03-10" },
];

const TABS = ["ใบส่งมอบหลัก", "Integration/Activation", "Additional Donation", "อนุมัติ"] as const;
type Tab = (typeof TABS)[number];

/* ═══════ Component ═══════ */
export default function HandoverListPage() {
  const [activeTab, setActiveTab] = useState<Tab>("ใบส่งมอบหลัก");
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      {/* ── Title ── */}
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        ใบส่งมอบ MK
      </h1>

      {/* ── Info banner ── */}
      <div
        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm"
        style={{ backgroundColor: "#EFF6FF", color: AZURE, border: `1px solid ${AZURE}30` }}
      >
        <Info size={18} className="shrink-0" />
        <span>เอกสารที่อนุมัติแล้วแก้ไขไม่ได้ ต้องออก Revision ใหม่</span>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 border-b" style={{ borderColor: BORDER }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === t
                ? "border-b-2 text-white rounded-t-lg"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={activeTab === t ? { borderColor: AZURE, backgroundColor: AZURE, color: "#fff" } : {}}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      {activeTab === "ใบส่งมอบหลัก" && <MainTab search={search} setSearch={setSearch} />}
      {activeTab === "Integration/Activation" && <IntegrationTab />}
      {activeTab === "Additional Donation" && <DonationTab />}
      {activeTab === "อนุมัติ" && <ApprovalTab />}
    </div>
  );
}

/* ───────── Tab 1: Main ───────── */
function MainTab({ search, setSearch }: { search: string; setSearch: (v: string) => void }) {
  const filtered = mainRows.filter(
    (r) =>
      r.mkNo.toLowerCase().includes(search.toLowerCase()) ||
      r.project.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาเลข MK / โครงการ..."
            className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: BORDER }}
          />
        </div>
        <button
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          style={{ backgroundColor: AZURE }}
        >
          <Plus size={16} />
          สร้างใบส่งมอบ
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["เลข MK", "โครงการ", "ประเภท", "เวอร์ชัน", "วันที่สร้าง", "วันอนุมัติ", "สถานะ", "จัดการ"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="border-t transition-colors hover:bg-gray-50"
                style={{
                  borderColor: BORDER,
                  backgroundColor: r.status === "Locked" ? LOCKED_BG : undefined,
                }}
              >
                <td className="px-4 py-3 font-mono whitespace-nowrap" style={{ color: INK }}>
                  {r.mkNo}
                </td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.type}</td>
                <td className="px-4 py-3 text-center" style={{ color: INK }}>v{r.version}</td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.createdAt}</td>
                <td className="px-4 py-3" style={{ color: INK }}>{r.approvedAt ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[r.status]}`}>
                    {r.status === "Locked" && <Lock size={12} />}
                    {r.status === "Draft" && (
                      <span className="mr-1 rounded bg-gray-300 px-1 text-[10px] font-bold uppercase tracking-wider text-gray-600">
                        DRAFT
                      </span>
                    )}
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="rounded p-1 hover:bg-gray-100" title="ดู">
                      <Eye size={16} style={{ color: INK }} />
                    </button>
                    {(r.status === "Draft" || r.status === "Submitted") && (
                      <button className="rounded p-1 hover:bg-gray-100" title="แก้ไข">
                        <Edit size={16} style={{ color: AZURE }} />
                      </button>
                    )}
                    {r.status === "Approved" && (
                      <>
                        <button
                          className="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-white"
                          style={{ backgroundColor: GREEN }}
                        >
                          <FileDown size={14} /> Export PDF
                        </button>
                        <button
                          className="flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium"
                          style={{ borderColor: AZURE, color: AZURE }}
                        >
                          <RotateCcw size={14} /> สร้าง Revision
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ───────── Tab 2: Integration ───────── */
function IntegrationTab() {
  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
            {["เลขที่", "โครงการ", "ประเภท", "วันที่สร้าง", "สถานะ", "จัดการ"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {integrationRows.map((r) => (
            <tr
              key={r.id}
              className="border-t transition-colors hover:bg-gray-50"
              style={{ borderColor: BORDER, backgroundColor: r.status === "Locked" ? LOCKED_BG : undefined }}
            >
              <td className="px-4 py-3 font-mono" style={{ color: INK }}>{r.mkNo}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.type}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.createdAt}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[r.status]}`}>
                  {r.status === "Locked" && <Lock size={12} />}
                  {r.status === "Draft" && (
                    <span className="mr-1 rounded bg-gray-300 px-1 text-[10px] font-bold uppercase tracking-wider text-gray-600">DRAFT</span>
                  )}
                  {r.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <button className="rounded p-1 hover:bg-gray-100"><Eye size={16} style={{ color: INK }} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────── Tab 3: Donation ───────── */
function DonationTab() {
  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
            {["เลขที่", "โครงการ", "ประเภท", "วันที่สร้าง", "สถานะ", "จัดการ"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {donationRows.map((r) => (
            <tr
              key={r.id}
              className="border-t transition-colors hover:bg-gray-50"
              style={{ borderColor: BORDER }}
            >
              <td className="px-4 py-3 font-mono" style={{ color: INK }}>{r.mkNo}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.type}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.createdAt}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[r.status]}`}>
                  {r.status === "Draft" && (
                    <span className="mr-1 rounded bg-gray-300 px-1 text-[10px] font-bold uppercase tracking-wider text-gray-600">DRAFT</span>
                  )}
                  {r.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <button className="rounded p-1 hover:bg-gray-100"><Eye size={16} style={{ color: INK }} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────── Tab 4: Approval ───────── */
function ApprovalTab() {
  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
            {["เลขที่", "โครงการ", "ประเภท", "ผู้ส่ง", "วันที่ส่ง", "จัดการ"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {approvalRows.map((r) => (
            <tr key={r.id} className="border-t transition-colors hover:bg-gray-50" style={{ borderColor: BORDER }}>
              <td className="px-4 py-3 font-mono" style={{ color: INK }}>{r.mkNo}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.project}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.type}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.submittedBy}</td>
              <td className="px-4 py-3" style={{ color: INK }}>{r.submittedAt}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    className="flex items-center gap-1 rounded px-3 py-1 text-xs font-medium text-white transition hover:opacity-90"
                    style={{ backgroundColor: GREEN }}
                  >
                    <CheckCircle size={14} /> Approve
                  </button>
                  <button
                    className="flex items-center gap-1 rounded border px-3 py-1 text-xs font-medium transition hover:opacity-90"
                    style={{ borderColor: "#BE123C", color: "#BE123C" }}
                  >
                    <XCircle size={14} /> Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
