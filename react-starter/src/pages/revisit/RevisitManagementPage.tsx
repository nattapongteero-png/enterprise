import React, { useState } from 'react';
import {
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
  History,
  ShieldAlert,
} from 'lucide-react';

type TabKey = 'quota' | 'history' | 'exception';

type QuotaStatus = 'Active' | 'Warning' | 'Expired' | 'Full';
type HistoryStatus = 'Completed' | 'Pending' | 'Cancelled';
type ExceptionApprovalStatus = 'Approved' | 'Pending' | 'Rejected';

interface QuotaRow {
  project: string;
  product: string;
  package: string;
  totalQuota: number;
  used: number;
  remaining: number;
  warrantyExpiry: string;
  status: QuotaStatus;
}

interface HistoryRow {
  date: string;
  project: string;
  product: string;
  serviceCaseType: string;
  countsQuota: boolean;
  outOfPackage: boolean;
  status: HistoryStatus;
}

interface ExceptionRow {
  project: string;
  product: string;
  quotaRemaining: number;
  reason: string;
  requester: string;
  approvalStatus: ExceptionApprovalStatus;
}

const quotaStatusColorMap: Record<QuotaStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-700',
  Warning: 'bg-amber-100 text-amber-700',
  Expired: 'bg-gray-100 text-gray-600',
  Full: 'bg-red-100 text-red-700',
};

const historyStatusColorMap: Record<HistoryStatus, string> = {
  Completed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-gray-100 text-gray-600',
};

const exceptionStatusColorMap: Record<ExceptionApprovalStatus, string> = {
  Approved: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Rejected: 'bg-red-100 text-red-700',
};

const mockQuotaRows: QuotaRow[] = [
  { project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ DMS', package: 'Gold (20 ครั้ง)', totalQuota: 20, used: 14, remaining: 6, warrantyExpiry: '2027-03-31', status: 'Active' },
  { project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ SSO', package: 'Silver (10 ครั้ง)', totalQuota: 10, used: 9, remaining: 1, warrantyExpiry: '2027-03-31', status: 'Warning' },
  { project: 'ระบบ ERP กรมบัญชีกลาง', product: 'ระบบ ERP', package: 'Platinum (30 ครั้ง)', totalQuota: 30, used: 18, remaining: 12, warrantyExpiry: '2027-06-30', status: 'Active' },
  { project: 'โครงการ Digital ID', product: 'ระบบ API Gateway', package: 'Gold (20 ครั้ง)', totalQuota: 20, used: 20, remaining: 0, warrantyExpiry: '2026-12-31', status: 'Full' },
  { project: 'ระบบจัดการเอกสาร MOC', product: 'ระบบ DMS', package: 'Silver (10 ครั้ง)', totalQuota: 10, used: 7, remaining: 3, warrantyExpiry: '2026-09-30', status: 'Active' },
  { project: 'ระบบ HR ภาครัฐ', product: 'ระบบ HR', package: 'Gold (20 ครั้ง)', totalQuota: 20, used: 5, remaining: 15, warrantyExpiry: '2026-06-30', status: 'Expired' },
];

const mockHistoryRows: HistoryRow[] = [
  { date: '2026-03-20', project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ DMS', serviceCaseType: 'SERVICE_REQUEST', countsQuota: true, outOfPackage: false, status: 'Completed' },
  { date: '2026-03-18', project: 'ระบบ ERP กรมบัญชีกลาง', product: 'ระบบ ERP', serviceCaseType: 'CHANGE_REQUEST', countsQuota: true, outOfPackage: false, status: 'Completed' },
  { date: '2026-03-15', project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ SSO', serviceCaseType: 'INCIDENT_BUG', countsQuota: false, outOfPackage: false, status: 'Completed' },
  { date: '2026-03-12', project: 'โครงการ Digital ID', product: 'ระบบ API Gateway', serviceCaseType: 'SERVICE_REQUEST', countsQuota: true, outOfPackage: true, status: 'Completed' },
  { date: '2026-03-10', project: 'ระบบจัดการเอกสาร MOC', product: 'ระบบ DMS', serviceCaseType: 'INCIDENT_BUG', countsQuota: false, outOfPackage: false, status: 'Completed' },
  { date: '2026-03-08', project: 'ระบบ ERP กรมบัญชีกลาง', product: 'ระบบ ERP', serviceCaseType: 'INCIDENT_CONFIG', countsQuota: true, outOfPackage: false, status: 'Pending' },
  { date: '2026-03-05', project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ DMS', serviceCaseType: 'SERVICE_REQUEST', countsQuota: true, outOfPackage: false, status: 'Completed' },
  { date: '2026-03-01', project: 'ระบบ HR ภาครัฐ', product: 'ระบบ HR', serviceCaseType: 'CHANGE_REQUEST', countsQuota: true, outOfPackage: false, status: 'Cancelled' },
];

const mockExceptionRows: ExceptionRow[] = [
  { project: 'โครงการ Digital ID', product: 'ระบบ API Gateway', quotaRemaining: 0, reason: 'เกิด Critical Bug ต้องแก้ไขเร่งด่วน Quota หมดแล้ว', requester: 'สมชาย วงศ์สวัสดิ์', approvalStatus: 'Approved' },
  { project: 'โครงการ Smart City กรุงเทพ', product: 'ระบบ SSO', quotaRemaining: 1, reason: 'ลูกค้าขอ Change Request เพิ่มเติม อาจเกิน Quota', requester: 'สุดา แก้วมณี', approvalStatus: 'Pending' },
  { project: 'ระบบ HR ภาครัฐ', product: 'ระบบ HR', quotaRemaining: 15, reason: 'ขอ Revisit นอกประกัน (หมดประกันแล้ว)', requester: 'ประยุทธ์ จันทร์แจ่ม', approvalStatus: 'Rejected' },
];

const tabs: { key: TabKey; label: string; icon: React.ElementType }[] = [
  { key: 'quota', label: 'สรุป Quota', icon: RefreshCw },
  { key: 'history', label: 'ประวัติ Revisit', icon: History },
  { key: 'exception', label: 'Exception/Over-Quota', icon: ShieldAlert },
];

function getProgressColor(used: number, total: number): string {
  if (total === 0) return 'bg-gray-300';
  const pct = (used / total) * 100;
  if (pct >= 100) return 'bg-[#BE123C]';
  if (pct >= 80) return 'bg-[#F59E0B]';
  return 'bg-[#0D9488]';
}

function getProgressBgColor(used: number, total: number): string {
  if (total === 0) return 'bg-gray-100';
  const pct = (used / total) * 100;
  if (pct >= 100) return 'bg-red-50';
  if (pct >= 80) return 'bg-amber-50';
  return 'bg-teal-50';
}

export default function RevisitManagementPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('quota');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B]">จัดการ Revisit</h1>
          <p className="text-sm text-[#334155] mt-1">
            ติดตาม Quota, ประวัติ Revisit และคำขอ Exception
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-white border border-[#E2E8F0] rounded-xl p-1 mb-6 shadow-sm w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'text-[#334155] hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'quota' && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#1E293B] text-white">
                    <th className="text-left px-4 py-3 font-medium">โครงการ</th>
                    <th className="text-left px-4 py-3 font-medium">ผลิตภัณฑ์</th>
                    <th className="text-left px-4 py-3 font-medium">แพ็กเกจ</th>
                    <th className="text-center px-4 py-3 font-medium">Quota ทั้งหมด</th>
                    <th className="text-center px-4 py-3 font-medium">ใช้ไปแล้ว</th>
                    <th className="text-center px-4 py-3 font-medium">เหลือ</th>
                    <th className="text-center px-4 py-3 font-medium min-w-[180px]">การใช้งาน</th>
                    <th className="text-center px-4 py-3 font-medium">วันหมดประกัน</th>
                    <th className="text-center px-4 py-3 font-medium">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {mockQuotaRows.map((row, i) => {
                    const pct = row.totalQuota > 0 ? Math.round((row.used / row.totalQuota) * 100) : 0;
                    return (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-[#1E293B] font-medium max-w-[180px] truncate">
                          {row.project}
                        </td>
                        <td className="px-4 py-3 text-[#334155]">{row.product}</td>
                        <td className="px-4 py-3 text-[#334155]">{row.package}</td>
                        <td className="px-4 py-3 text-center font-medium text-[#1E293B]">
                          {row.totalQuota}
                        </td>
                        <td className="px-4 py-3 text-center text-[#334155]">{row.used}</td>
                        <td className="px-4 py-3 text-center font-medium text-[#1E293B]">
                          {row.remaining}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className={`flex-1 h-2.5 rounded-full ${getProgressBgColor(row.used, row.totalQuota)}`}>
                              <div
                                className={`h-full rounded-full transition-all ${getProgressColor(row.used, row.totalQuota)}`}
                                style={{ width: `${Math.min(pct, 100)}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-[#334155] w-10 text-right">
                              {pct}%
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center text-[#334155] whitespace-nowrap">
                          {row.warrantyExpiry}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${quotaStatusColorMap[row.status]}`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#1E293B] text-white">
                    <th className="text-left px-4 py-3 font-medium">วันที่</th>
                    <th className="text-left px-4 py-3 font-medium">โครงการ</th>
                    <th className="text-left px-4 py-3 font-medium">ผลิตภัณฑ์</th>
                    <th className="text-left px-4 py-3 font-medium">ประเภท Service Case</th>
                    <th className="text-center px-4 py-3 font-medium">นับ Quota</th>
                    <th className="text-center px-4 py-3 font-medium">Out of Package</th>
                    <th className="text-center px-4 py-3 font-medium">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {mockHistoryRows.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{row.date}</td>
                      <td className="px-4 py-3 text-[#1E293B] font-medium max-w-[180px] truncate">
                        {row.project}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">{row.product}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            row.serviceCaseType === 'INCIDENT_BUG'
                              ? 'bg-rose-100 text-rose-700'
                              : row.serviceCaseType === 'INCIDENT_CONFIG'
                              ? 'bg-amber-100 text-amber-700'
                              : row.serviceCaseType === 'SERVICE_REQUEST'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-purple-100 text-purple-700'
                          }`}
                        >
                          {row.serviceCaseType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.countsQuota ? (
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] mx-auto" />
                        ) : (
                          <span className="text-xs text-gray-400 flex items-center justify-center gap-1">
                            <XCircle className="w-4 h-4" />
                            ไม่นับ
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.outOfPackage ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-[#BE123C]">
                            <AlertTriangle className="w-3 h-3" />
                            Over
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${historyStatusColorMap[row.status]}`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="px-4 py-3 border-t border-[#E2E8F0] bg-slate-50">
              <p className="text-xs text-[#334155] flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>
                  <strong>INCIDENT_BUG</strong> ไม่นับ Quota ตาม SLA Policy
                </span>
              </p>
            </div>
          </div>
        )}

        {activeTab === 'exception' && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#1E293B] text-white">
                    <th className="text-left px-4 py-3 font-medium">โครงการ</th>
                    <th className="text-left px-4 py-3 font-medium">ผลิตภัณฑ์</th>
                    <th className="text-center px-4 py-3 font-medium">Quota เหลือ</th>
                    <th className="text-left px-4 py-3 font-medium">เหตุผล</th>
                    <th className="text-left px-4 py-3 font-medium">ผู้ขอ</th>
                    <th className="text-center px-4 py-3 font-medium">สถานะอนุมัติ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {mockExceptionRows.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-[#1E293B] font-medium max-w-[180px] truncate">
                        {row.project}
                      </td>
                      <td className="px-4 py-3 text-[#334155]">{row.product}</td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            row.quotaRemaining === 0
                              ? 'bg-red-100 text-[#BE123C]'
                              : row.quotaRemaining <= 2
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {row.quotaRemaining}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#334155] max-w-[250px]">{row.reason}</td>
                      <td className="px-4 py-3 text-[#1E293B] font-medium whitespace-nowrap">
                        {row.requester}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${exceptionStatusColorMap[row.approvalStatus]}`}
                        >
                          {row.approvalStatus === 'Approved' && (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          {row.approvalStatus === 'Pending' && <Clock className="w-3 h-3" />}
                          {row.approvalStatus === 'Rejected' && <XCircle className="w-3 h-3" />}
                          {row.approvalStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty state note */}
            <div className="px-4 py-3 border-t border-[#E2E8F0] bg-amber-50">
              <p className="text-xs text-amber-700 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                คำขอ Exception/Over-Quota ต้องได้รับการอนุมัติจาก Project Manager ก่อนดำเนินการ
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
