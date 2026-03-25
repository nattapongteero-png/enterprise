import {
  FolderKanban,
  FileText,
  ShoppingCart,
  Shield,
  Landmark,
  RotateCcw,
  Zap,
  Gift,
  FileCheck,
  TrendingUp,
  ShieldAlert,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── report definitions ───── */
interface ReportDef {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

const reports: ReportDef[] = [
  { title: "Project Portfolio Report", description: "สรุปภาพรวมโครงการทั้งหมด สถานะ และ timeline", icon: FolderKanban, color: AZURE },
  { title: "Contract Control Report", description: "ติดตามสัญญา วันหมดอายุ และ renewal", icon: FileText, color: NAVY },
  { title: "PO / Order Control Report", description: "ติดตามใบสั่งซื้อ สถานะการส่งมอบ", icon: ShoppingCart, color: NAVY },
  { title: "PDPA Contract Report", description: "รายงานสัญญาที่เกี่ยวข้องกับ PDPA compliance", icon: Shield, color: NAVY },
  { title: "Bond / Guarantee Report", description: "สรุปเงินค้ำประกัน สถานะ และกำหนดคืน", icon: Landmark, color: WARNING },
  { title: "Revisit Report", description: "รายงานการ revisit และผลลัพธ์", icon: RotateCcw, color: GREEN },
  { title: "Activation Compliance Report", description: "ตรวจสอบการ activate ตาม workflow ที่กำหนด", icon: Zap, color: AZURE },
  { title: "Donation Governance Report", description: "ติดตาม donation ตามนโยบาย governance", icon: Gift, color: GOV_RED },
  { title: "MK Document Report", description: "สรุปเอกสาร MK ทั้งหมด สถานะ และ revision", icon: FileCheck, color: GREEN },
  { title: "Cost / Margin Report", description: "วิเคราะห์ต้นทุนและ margin รายโครงการ", icon: TrendingUp, color: AZURE },
  { title: "Governance Monitoring Report", description: "ภาพรวม violations และ compliance score", icon: ShieldAlert, color: GOV_RED },
  { title: "Weekly Compliance Dashboard", description: "แดชบอร์ดรายสัปดาห์ สำหรับทีม compliance", icon: BarChart3, color: GREEN },
];

/* ═══════ Component ═══════ */
export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        รายงาน
      </h1>

      {/* ── Report grid ── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => {
          const Icon = r.icon;
          return (
            <div
              key={r.title}
              className="group flex flex-col rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              style={{ borderColor: BORDER }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${r.color}15`, color: r.color }}
                >
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold" style={{ color: NAVY }}>
                    {r.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    {r.description}
                  </p>
                </div>
              </div>

              <button
                className="mt-4 self-end rounded-lg px-4 py-2 text-xs font-medium text-white transition hover:opacity-90"
                style={{ backgroundColor: r.color }}
              >
                เปิดรายงาน
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
