import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  CalendarDays,
  Tag,
  Building2,
  Users,
  DollarSign,
  FileText,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

type VisitStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected';

const statusColorMap: Record<VisitStatus, string> = {
  Draft: 'bg-gray-100 text-gray-600',
  Submitted: 'bg-blue-100 text-blue-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-red-100 text-red-700',
};

// Mock data for an approved visit
const mockVisit = {
  id: 'SV-001',
  date: '2026-03-20',
  visitType: 'INSTALL' as const,
  project: 'โครงการ Smart City กรุงเทพ',
  location: 'อาคาร A ชั้น 3, ศูนย์ราชการ แจ้งวัฒนะ',
  status: 'Approved' as VisitStatus,
  summary:
    'ติดตั้งระบบ DMS และ SSO สำหรับอาคาร A พร้อมทดสอบการเชื่อมต่อกับระบบ ERP ที่ติดตั้งไว้ก่อนหน้า ดำเนินการเสร็จสิ้นตามแผน ไม่มีปัญหาระหว่างการติดตั้ง',
  approver: 'คุณวิชัย ศรีสุข',
  approvedDate: '2026-03-21',
  approvalNote: 'อนุมัติ ข้อมูลครบถ้วน Manday สอดคล้องกับขอบเขตงาน',
  products: [
    { name: 'ระบบจัดการเอกสาร (DMS)', serviceCaseType: 'Service Request' },
    { name: 'ระบบ Single Sign-On (SSO)', serviceCaseType: 'Change Request' },
  ],
  team: [
    { name: 'สมชาย วงศ์สวัสดิ์', level: 'Lead', hours: 8, manday: 1.0 },
    { name: 'สุดา แก้วมณี', level: 'Staff', hours: 8, manday: 1.0 },
    { name: 'ประยุทธ์ จันทร์แจ่ม', level: 'Staff', hours: 8, manday: 1.0 },
    { name: 'วิชัย ศรีสุข', level: 'PM', hours: 4, manday: 0.5 },
  ],
  allocations: [
    { name: 'สมชาย วงศ์สวัสดิ์', manday: 1.0, dms: 60, sso: 40 },
    { name: 'สุดา แก้วมณี', manday: 1.0, dms: 50, sso: 50 },
    { name: 'ประยุทธ์ จันทร์แจ่ม', manday: 1.0, dms: 30, sso: 70 },
    { name: 'วิชัย ศรีสุข', manday: 0.5, dms: 50, sso: 50 },
  ],
  expenses: [
    { category: 'ค่าเดินทาง', amount: 2500, description: 'ค่ารถตู้ไป-กลับ 4 คน' },
    { category: 'ค่าอาหาร', amount: 1200, description: 'อาหารกลางวัน 4 คน' },
    { category: 'ค่าอุปกรณ์', amount: 800, description: 'สาย LAN และ Adapter' },
  ],
  laborCost: [
    { name: 'สมชาย วงศ์สวัสดิ์', level: 'Lead', manday: 1.0, rate: 4500, total: 4500 },
    { name: 'สุดา แก้วมณี', level: 'Staff', manday: 1.0, rate: 3000, total: 3000 },
    { name: 'ประยุทธ์ จันทร์แจ่ม', level: 'Staff', manday: 1.0, rate: 3000, total: 3000 },
    { name: 'วิชัย ศรีสุข', level: 'PM', manday: 0.5, rate: 5500, total: 2750 },
  ],
};

const visitTypeColorMap: Record<string, string> = {
  INSTALL: 'bg-sky-100 text-sky-700',
  REVISIT: 'bg-teal-100 text-teal-700',
  EMERGENCY: 'bg-rose-100 text-rose-700',
  SUPPORT: 'bg-amber-100 text-amber-700',
};

export default function SiteVisitDetailPage() {
  const [approvalNote, setApprovalNote] = useState('');
  const visit = mockVisit;
  const totalExpense = visit.expenses.reduce((s, e) => s + e.amount, 0);
  const totalLabor = visit.laborCost.reduce((s, l) => s + l.total, 0);
  const totalManday = visit.team.reduce((s, t) => s + t.manday, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#334155]" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-[#1E293B]">รายละเอียด Site Visit</h1>
              <span className="text-sm text-[#334155] bg-gray-100 px-2.5 py-0.5 rounded-full font-mono">
                {visit.id}
              </span>
            </div>
            <p className="text-sm text-[#334155] mt-0.5">{visit.project}</p>
          </div>
        </div>

        {/* Visit Info Header Card */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-sm mb-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-[#334155]">
              <CalendarDays className="w-4 h-4 text-[#0284C7]" />
              <span className="font-medium">{visit.date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Tag className="w-4 h-4 text-[#0284C7]" />
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${visitTypeColorMap[visit.visitType]}`}
              >
                {visit.visitType}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#334155]">
              <Building2 className="w-4 h-4 text-[#0284C7]" />
              <span>{visit.project}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#334155]">
              <MapPin className="w-4 h-4 text-[#0284C7]" />
              <span>{visit.location}</span>
            </div>
            <div className="ml-auto">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColorMap[visit.status]}`}
              >
                {visit.status}
              </span>
            </div>
          </div>
        </div>

        {/* Approved Banner */}
        {visit.status === 'Approved' && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#0D9488] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">อนุมัติแล้ว</p>
              <p className="text-sm text-emerald-700 mt-0.5">
                อนุมัติโดย {visit.approver} เมื่อวันที่ {visit.approvedDate}
              </p>
              {visit.approvalNote && (
                <p className="text-sm text-emerald-600 mt-1 italic">"{visit.approvalNote}"</p>
              )}
            </div>
          </div>
        )}

        {/* ข้อมูลทั่วไป */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0284C7]" />
            ข้อมูลทั่วไป
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#334155] uppercase tracking-wide mb-1">โครงการ</p>
              <p className="text-sm font-medium text-[#1E293B]">{visit.project}</p>
            </div>
            <div>
              <p className="text-xs text-[#334155] uppercase tracking-wide mb-1">วันที่เข้าไซต์</p>
              <p className="text-sm font-medium text-[#1E293B]">{visit.date}</p>
            </div>
            <div>
              <p className="text-xs text-[#334155] uppercase tracking-wide mb-1">ประเภท Visit</p>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${visitTypeColorMap[visit.visitType]}`}
              >
                {visit.visitType}
              </span>
            </div>
            <div>
              <p className="text-xs text-[#334155] uppercase tracking-wide mb-1">สถานที่</p>
              <p className="text-sm font-medium text-[#1E293B]">{visit.location}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs text-[#334155] uppercase tracking-wide mb-1">สรุปการดำเนินงาน</p>
              <p className="text-sm text-[#334155] leading-relaxed">{visit.summary}</p>
            </div>
          </div>
        </div>

        {/* ผลิตภัณฑ์ */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#0284C7]" />
            ผลิตภัณฑ์
          </h2>
          <div className="space-y-2">
            {visit.products.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-[#E2E8F0]"
              >
                <span className="text-sm font-medium text-[#1E293B]">{p.name}</span>
                <span className="text-xs bg-sky-100 text-sky-700 px-2.5 py-0.5 rounded-full font-medium">
                  {p.serviceCaseType}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ทีมงาน + Manday Allocation */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#0284C7]" />
            ทีมงาน
          </h2>

          {/* Team Table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1E293B] text-white">
                  <th className="text-left px-4 py-2.5 font-medium">ชื่อ</th>
                  <th className="text-left px-4 py-2.5 font-medium">ระดับ</th>
                  <th className="text-center px-4 py-2.5 font-medium">ชั่วโมงทำงาน</th>
                  <th className="text-center px-4 py-2.5 font-medium">Manday</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {visit.team.map((m, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-[#1E293B] font-medium">{m.name}</td>
                    <td className="px-4 py-2.5 text-[#334155]">{m.level}</td>
                    <td className="px-4 py-2.5 text-center text-[#334155]">{m.hours}</td>
                    <td className="px-4 py-2.5 text-center font-medium text-[#1E293B]">
                      {m.manday.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t-2 border-[#E2E8F0]">
                  <td colSpan={3} className="px-4 py-2.5 font-semibold text-[#1E293B]">
                    รวม Manday
                  </td>
                  <td className="px-4 py-2.5 text-center font-bold text-[#0284C7] text-base">
                    {totalManday.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Allocation Table */}
          <h3 className="text-sm font-semibold text-[#334155] mb-3">
            การจัดสรร Manday ตามผลิตภัณฑ์ (%)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                  <th className="text-left px-4 py-2.5 font-medium text-[#334155]">สมาชิก</th>
                  <th className="text-center px-4 py-2.5 font-medium text-[#334155]">Manday</th>
                  <th className="text-center px-4 py-2.5 font-medium text-[#334155]">DMS (%)</th>
                  <th className="text-center px-4 py-2.5 font-medium text-[#334155]">SSO (%)</th>
                  <th className="text-center px-4 py-2.5 font-medium text-[#334155]">รวม</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {visit.allocations.map((a, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-[#1E293B] font-medium">{a.name}</td>
                    <td className="px-4 py-2.5 text-center text-[#334155]">
                      {a.manday.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5 text-center text-[#334155]">{a.dms}%</td>
                    <td className="px-4 py-2.5 text-center text-[#334155]">{a.sso}%</td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                        {a.dms + a.sso}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ค่าใช้จ่าย */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#0284C7]" />
            ค่าใช้จ่าย
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                  <th className="text-left px-4 py-2.5 font-medium text-[#334155]">หมวดหมู่</th>
                  <th className="text-right px-4 py-2.5 font-medium text-[#334155]">จำนวนเงิน</th>
                  <th className="text-left px-4 py-2.5 font-medium text-[#334155]">รายละเอียด</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {visit.expenses.map((e, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-[#1E293B] font-medium">{e.category}</td>
                    <td className="px-4 py-2.5 text-right text-[#334155]">
                      {e.amount.toLocaleString()} บาท
                    </td>
                    <td className="px-4 py-2.5 text-[#334155]">{e.description}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t-2 border-[#E2E8F0]">
                  <td className="px-4 py-2.5 font-semibold text-[#1E293B]">รวมค่าใช้จ่าย</td>
                  <td className="px-4 py-2.5 text-right font-bold text-[#1E293B]">
                    {totalExpense.toLocaleString()} บาท
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Labor Cost */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0284C7]" />
            ต้นทุนแรงงาน (Labor Cost) - คำนวณอัตโนมัติ
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1E293B] text-white">
                  <th className="text-left px-4 py-2.5 font-medium">ชื่อ</th>
                  <th className="text-left px-4 py-2.5 font-medium">ระดับ</th>
                  <th className="text-center px-4 py-2.5 font-medium">Manday</th>
                  <th className="text-right px-4 py-2.5 font-medium">อัตรา/วัน</th>
                  <th className="text-right px-4 py-2.5 font-medium">รวม</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {visit.laborCost.map((l, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-[#1E293B] font-medium">{l.name}</td>
                    <td className="px-4 py-2.5 text-[#334155]">{l.level}</td>
                    <td className="px-4 py-2.5 text-center text-[#334155]">
                      {l.manday.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-[#334155]">
                      {l.rate.toLocaleString()} บาท
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium text-[#1E293B]">
                      {l.total.toLocaleString()} บาท
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t-2 border-[#E2E8F0]">
                  <td colSpan={4} className="px-4 py-3 font-semibold text-[#1E293B]">
                    รวมต้นทุนแรงงาน
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-[#0284C7] text-base">
                    {totalLabor.toLocaleString()} บาท
                  </td>
                </tr>
                <tr className="bg-amber-50 border-t border-amber-200">
                  <td colSpan={4} className="px-4 py-3 font-semibold text-[#1E293B]">
                    รวมทั้งหมด (ค่าใช้จ่าย + ต้นทุนแรงงาน)
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-[#1E293B] text-base">
                    {(totalExpense + totalLabor).toLocaleString()} บาท
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Approval Section */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0284C7]" />
            การอนุมัติ (สำหรับ PM)
          </h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-[#334155] mb-1">
              หมายเหตุการอนุมัติ
            </label>
            <textarea
              value={approvalNote}
              onChange={(e) => setApprovalNote(e.target.value)}
              rows={3}
              placeholder="กรอกหมายเหตุ (ถ้ามี)..."
              className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] resize-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0D9488] rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
              อนุมัติ
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#BE123C] rounded-lg hover:bg-rose-800 transition-colors shadow-sm">
              <XCircle className="w-4 h-4" />
              ปฏิเสธ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
