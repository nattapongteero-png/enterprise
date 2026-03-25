import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  CalendarDays,
  MapPin,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

type VisitType = 'ALL' | 'INSTALL' | 'REVISIT' | 'EMERGENCY' | 'SUPPORT';
type VisitStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected';

interface SiteVisitRow {
  id: string;
  date: string;
  project: string;
  visitType: Exclude<VisitType, 'ALL'>;
  location: string;
  teamCount: number;
  totalManday: number;
  status: VisitStatus;
}

const visitTypeLabelMap: Record<Exclude<VisitType, 'ALL'>, string> = {
  INSTALL: 'INSTALL',
  REVISIT: 'REVISIT',
  EMERGENCY: 'EMERGENCY',
  SUPPORT: 'SUPPORT',
};

const visitTypeColorMap: Record<Exclude<VisitType, 'ALL'>, string> = {
  INSTALL: 'bg-sky-100 text-sky-700',
  REVISIT: 'bg-teal-100 text-teal-700',
  EMERGENCY: 'bg-rose-100 text-rose-700',
  SUPPORT: 'bg-amber-100 text-amber-700',
};

const statusColorMap: Record<VisitStatus, string> = {
  Draft: 'bg-gray-100 text-gray-600',
  Submitted: 'bg-blue-100 text-blue-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-red-100 text-red-700',
};

const statusLabelMap: Record<VisitStatus, string> = {
  Draft: 'Draft',
  Submitted: 'Submitted',
  Approved: 'Approved',
  Rejected: 'Rejected',
};

const mockRows: SiteVisitRow[] = [
  { id: 'SV-001', date: '2026-03-20', project: 'โครงการ Smart City กรุงเทพ', visitType: 'INSTALL', location: 'อาคาร A ชั้น 3', teamCount: 4, totalManday: 8.0, status: 'Approved' },
  { id: 'SV-002', date: '2026-03-18', project: 'ระบบ ERP กรมบัญชีกลาง', visitType: 'REVISIT', location: 'กรมบัญชีกลาง อาคาร 2', teamCount: 3, totalManday: 6.0, status: 'Approved' },
  { id: 'SV-003', date: '2026-03-15', project: 'โครงการ Digital ID', visitType: 'EMERGENCY', location: 'Data Center แจ้งวัฒนะ', teamCount: 2, totalManday: 4.0, status: 'Submitted' },
  { id: 'SV-004', date: '2026-03-12', project: 'ระบบจัดการเอกสาร MOC', visitType: 'SUPPORT', location: 'กระทรวงพาณิชย์ ชั้น 5', teamCount: 2, totalManday: 3.5, status: 'Approved' },
  { id: 'SV-005', date: '2026-03-10', project: 'โครงการ Smart City กรุงเทพ', visitType: 'INSTALL', location: 'อาคาร B ชั้น 1', teamCount: 5, totalManday: 10.0, status: 'Draft' },
  { id: 'SV-006', date: '2026-03-08', project: 'ระบบ HR ภาครัฐ', visitType: 'REVISIT', location: 'สำนักงาน กพ.', teamCount: 3, totalManday: 4.5, status: 'Approved' },
  { id: 'SV-007', date: '2026-03-05', project: 'โครงการ Digital ID', visitType: 'SUPPORT', location: 'TOT สำนักงานใหญ่', teamCount: 2, totalManday: 3.0, status: 'Rejected' },
  { id: 'SV-008', date: '2026-03-01', project: 'ระบบจัดการเอกสาร MOC', visitType: 'INSTALL', location: 'กระทรวงพาณิชย์ ชั้น 3', teamCount: 4, totalManday: 7.0, status: 'Submitted' },
];

const filterOptions: { value: VisitType; label: string }[] = [
  { value: 'ALL', label: 'ทั้งหมด' },
  { value: 'INSTALL', label: 'INSTALL' },
  { value: 'REVISIT', label: 'REVISIT' },
  { value: 'EMERGENCY', label: 'EMERGENCY' },
  { value: 'SUPPORT', label: 'SUPPORT' },
];

const stats = [
  { label: 'ทั้งหมด', value: 89, icon: CalendarDays, color: 'text-[#1E293B]', bg: 'bg-slate-50' },
  { label: 'เดือนนี้', value: 12, icon: Clock, color: 'text-[#0284C7]', bg: 'bg-sky-50' },
  { label: 'รออนุมัติ', value: 5, icon: MapPin, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { label: 'อนุมัติแล้ว', value: 72, icon: Users, color: 'text-[#0D9488]', bg: 'bg-teal-50' },
];

export default function SiteVisitListPage() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<VisitType>('ALL');

  const filtered = mockRows.filter((row) => {
    const matchesSearch =
      row.project.toLowerCase().includes(search.toLowerCase()) ||
      row.location.toLowerCase().includes(search.toLowerCase()) ||
      row.id.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'ALL' || row.visitType === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B]">รายการ Site Visit</h1>
          <p className="text-sm text-[#334155] mt-1">จัดการและติดตามการเข้าไซต์ทั้งหมด</p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาโครงการ, สถานที่..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent bg-white"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as VisitType)}
                className="pl-10 pr-8 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent bg-white appearance-none cursor-pointer"
              >
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#0284C7] text-white text-sm font-medium rounded-lg hover:bg-sky-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            สร้าง Site Visit
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${stat.bg} border border-[#E2E8F0] rounded-xl p-4 flex items-center gap-4`}
            >
              <div className={`p-2.5 rounded-lg bg-white shadow-sm`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-[#334155]">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1E293B] text-white">
                  <th className="text-left px-4 py-3 font-medium">วันที่</th>
                  <th className="text-left px-4 py-3 font-medium">โครงการ</th>
                  <th className="text-left px-4 py-3 font-medium">ประเภท Visit</th>
                  <th className="text-left px-4 py-3 font-medium">สถานที่</th>
                  <th className="text-center px-4 py-3 font-medium">ทีม (คน)</th>
                  <th className="text-center px-4 py-3 font-medium">Manday รวม</th>
                  <th className="text-center px-4 py-3 font-medium">สถานะ</th>
                  <th className="text-center px-4 py-3 font-medium">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{row.date}</td>
                    <td className="px-4 py-3 text-[#1E293B] font-medium max-w-[200px] truncate">
                      {row.project}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${visitTypeColorMap[row.visitType]}`}
                      >
                        {visitTypeLabelMap[row.visitType]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#334155] max-w-[180px] truncate">{row.location}</td>
                    <td className="px-4 py-3 text-center text-[#334155]">{row.teamCount}</td>
                    <td className="px-4 py-3 text-center font-medium text-[#1E293B]">
                      {row.totalManday.toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[row.status]}`}
                      >
                        {statusLabelMap[row.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 text-[#334155] hover:text-[#0284C7] hover:bg-sky-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-[#334155] hover:text-[#F59E0B] hover:bg-amber-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-[#334155] hover:text-[#BE123C] hover:bg-rose-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                      ไม่พบข้อมูล Site Visit
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#E2E8F0]">
            <p className="text-sm text-[#334155]">
              แสดง {filtered.length} จาก {mockRows.length} รายการ
            </p>
            <div className="flex items-center gap-1">
              <button className="p-1.5 border border-[#E2E8F0] rounded-lg hover:bg-gray-50 transition-colors">
                <ChevronLeft className="w-4 h-4 text-[#334155]" />
              </button>
              <button className="px-3 py-1.5 text-sm bg-[#0284C7] text-white rounded-lg font-medium">
                1
              </button>
              <button className="px-3 py-1.5 text-sm text-[#334155] hover:bg-gray-50 rounded-lg">
                2
              </button>
              <button className="px-3 py-1.5 text-sm text-[#334155] hover:bg-gray-50 rounded-lg">
                3
              </button>
              <button className="p-1.5 border border-[#E2E8F0] rounded-lg hover:bg-gray-50 transition-colors">
                <ChevronRight className="w-4 h-4 text-[#334155]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
