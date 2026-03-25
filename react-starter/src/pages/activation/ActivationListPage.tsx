import { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  Filter,
  Zap,
  ChevronRight,
  AlertTriangle,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  TimerOff,
} from 'lucide-react';

/* ── colour tokens ── */
const navy = '#1E293B';
const azure = '#0284C7';
const govRed = '#BE123C';
const green = '#0D9488';
const ink = '#334155';
const border = '#E2E8F0';
const warning = '#F59E0B';

/* ── types ── */
type RequestType = 'Trial' | 'GoLive' | 'Extend' | 'Feature Enable';
type RequestStatus = 'Draft' | 'Submitted' | 'In Review' | 'Approved' | 'Rejected' | 'Active' | 'Expired';
type LicenseStatus = 'Active' | 'Expired' | 'Expiring Soon';
type Tab = 'all' | 'approval' | 'license';

interface ActivationRequest {
  id: string;
  project: string;
  product: string;
  requestType: RequestType;
  scope: string;
  requestDate: string;
  status: RequestStatus;
}

interface ApprovalItem {
  id: string;
  project: string;
  product: string;
  requestType: RequestType;
  currentStep: string;
  slaDays: number;
  status: 'Pending' | 'Overdue';
}

interface LicenseItem {
  project: string;
  product: string;
  licenseType: string;
  scope: string;
  startDate: string;
  endDate: string;
  status: LicenseStatus;
}

/* ── mock data ── */
const requests: ActivationRequest[] = [
  { id: 'ACT-2569-001', project: 'ระบบ HIS รพ.กรุงเทพ', product: 'HIS Core', requestType: 'GoLive', scope: 'Full modules', requestDate: '2025-11-01', status: 'Active' },
  { id: 'ACT-2569-002', project: 'ระบบ RIS รพ.รามาธิบดี', product: 'RIS Module', requestType: 'Trial', scope: 'Radiology only', requestDate: '2025-11-05', status: 'Submitted' },
  { id: 'ACT-2569-003', project: 'ระบบ Pharmacy รพ.จุฬาฯ', product: 'Pharmacy Suite', requestType: 'Extend', scope: 'Extend 6 months', requestDate: '2025-11-10', status: 'In Review' },
  { id: 'ACT-2569-004', project: 'ระบบ LIS รพ.ศิริราช', product: 'LIS Core', requestType: 'Feature Enable', scope: 'Microbiology add-on', requestDate: '2025-10-20', status: 'Approved' },
  { id: 'ACT-2569-005', project: 'ระบบ EMR รพ.บำรุงราษฎร์', product: 'EMR Platform', requestType: 'GoLive', scope: 'OPD + IPD', requestDate: '2025-09-15', status: 'Active' },
  { id: 'ACT-2569-006', project: 'ระบบ PACS รพ.พญาไท', product: 'PACS Viewer', requestType: 'Trial', scope: 'Trial 30 days', requestDate: '2025-11-12', status: 'Draft' },
  { id: 'ACT-2569-007', project: 'ระบบ Nursing รพ.ธรรมศาสตร์', product: 'Nursing Module', requestType: 'Extend', scope: 'Extend 3 months', requestDate: '2025-08-01', status: 'Expired' },
  { id: 'ACT-2569-008', project: 'ระบบ OPD รพ.เจ้าพระยา', product: 'OPD Lite', requestType: 'GoLive', scope: 'Full OPD', requestDate: '2025-11-15', status: 'Rejected' },
];

const approvalItems: ApprovalItem[] = [
  { id: 'ACT-2569-002', project: 'ระบบ RIS รพ.รามาธิบดี', product: 'RIS Module', requestType: 'Trial', currentStep: 'PM Review', slaDays: 2, status: 'Pending' },
  { id: 'ACT-2569-003', project: 'ระบบ Pharmacy รพ.จุฬาฯ', product: 'Pharmacy Suite', requestType: 'Extend', currentStep: 'Marketing Approve', slaDays: 5, status: 'Overdue' },
  { id: 'ACT-2569-009', project: 'ระบบ OR รพ.มหาราช', product: 'OR Suite', requestType: 'GoLive', currentStep: 'Executive Approve', slaDays: 1, status: 'Pending' },
  { id: 'ACT-2569-010', project: 'ระบบ ER รพ.ราชวิถี', product: 'ER Module', requestType: 'Feature Enable', currentStep: 'PM Review', slaDays: 3, status: 'Pending' },
];

const licenseItems: LicenseItem[] = [
  { project: 'ระบบ HIS รพ.กรุงเทพ', product: 'HIS Core', licenseType: 'GoLive', scope: 'Full modules', startDate: '2025-03-01', endDate: '2026-02-28', status: 'Active' },
  { project: 'ระบบ EMR รพ.บำรุงราษฎร์', product: 'EMR Platform', licenseType: 'GoLive', scope: 'OPD + IPD', startDate: '2024-09-15', endDate: '2025-09-14', status: 'Active' },
  { project: 'ระบบ LIS รพ.ศิริราช', product: 'LIS Core', licenseType: 'Feature Enable', scope: 'Microbiology add-on', startDate: '2025-10-20', endDate: '2026-04-19', status: 'Active' },
  { project: 'ระบบ Nursing รพ.ธรรมศาสตร์', product: 'Nursing Module', licenseType: 'Extend', scope: 'Extend 3 months', startDate: '2025-02-01', endDate: '2025-08-01', status: 'Expired' },
  { project: 'ระบบ PACS รพ.พญาไท', product: 'PACS Viewer', licenseType: 'Trial', scope: 'Trial 30 days', startDate: '2025-11-01', endDate: '2025-12-01', status: 'Expiring Soon' },
  { project: 'ระบบ RIS รพ.รามาธิบดี', product: 'RIS Module', licenseType: 'Trial', scope: 'Radiology only', startDate: '2025-11-05', endDate: '2025-12-05', status: 'Expiring Soon' },
];

/* ── helpers ── */
const requestTypeColors: Record<RequestType, { bg: string; text: string }> = {
  Trial: { bg: '#EFF6FF', text: azure },
  GoLive: { bg: '#ECFDF5', text: green },
  Extend: { bg: '#FFFBEB', text: warning },
  'Feature Enable': { bg: '#F3E8FF', text: '#7C3AED' },
};

const statusColors: Record<RequestStatus, { bg: string; text: string }> = {
  Draft: { bg: '#F1F5F9', text: ink },
  Submitted: { bg: '#EFF6FF', text: azure },
  'In Review': { bg: '#FFFBEB', text: warning },
  Approved: { bg: '#ECFDF5', text: green },
  Rejected: { bg: '#FFF1F2', text: govRed },
  Active: { bg: '#ECFDF5', text: green },
  Expired: { bg: '#FFF1F2', text: govRed },
};

const licenseStatusColors: Record<LicenseStatus, { bg: string; text: string }> = {
  Active: { bg: '#ECFDF5', text: green },
  Expired: { bg: '#FFF1F2', text: govRed },
  'Expiring Soon': { bg: '#FFFBEB', text: warning },
};

/* ── component ── */
export default function ActivationListPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ทั้งหมด');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'คำขอทั้งหมด' },
    { key: 'approval', label: 'Approval Inbox' },
    { key: 'license', label: 'สถานะ License' },
  ];

  const filteredRequests = requests.filter((r) => {
    const matchSearch =
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.project.toLowerCase().includes(search.toLowerCase()) ||
      r.product.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ทั้งหมด' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'ทั้งหมด', value: 45, icon: FileText, color: navy },
    { label: 'รออนุมัติ', value: 8, icon: Clock, color: warning },
    { label: 'Active', value: 32, icon: CheckCircle2, color: green },
    { label: 'Expired', value: 5, icon: TimerOff, color: govRed },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-6" style={{ color: navy }}>
          Activation Requests
        </h1>

        {/* Zero Tolerance Banner */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-lg mb-6"
          style={{ backgroundColor: '#FFF1F2', border: `1px solid ${govRed}33` }}
        >
          <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: govRed }} />
          <span className="text-sm font-medium" style={{ color: govRed }}>
            Activation ห้าม Active ถ้าไม่มี Approved workflow
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b" style={{ borderColor: border }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-4 py-2.5 text-sm font-medium transition-colors relative"
              style={{
                color: activeTab === tab.key ? azure : ink,
                borderBottom: activeTab === tab.key ? `2px solid ${azure}` : '2px solid transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: คำขอทั้งหมด */}
        {activeTab === 'all' && (
          <>
            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: ink }} />
                <input
                  type="text"
                  placeholder="ค้นหาคำขอ..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2"
                  style={{ border: `1px solid ${border}`, color: ink }}
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: ink }} />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 pr-8 py-2.5 rounded-lg text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2"
                  style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff' }}
                >
                  <option>ทั้งหมด</option>
                  <option>Draft</option>
                  <option>Submitted</option>
                  <option>In Review</option>
                  <option>Approved</option>
                  <option>Rejected</option>
                  <option>Active</option>
                  <option>Expired</option>
                </select>
              </div>
              <Link
                to="/activation/create"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: azure }}
              >
                <Zap className="w-4 h-4" />
                สร้างคำขอ Activation
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white rounded-xl p-4 flex items-center gap-4"
                  style={{ border: `1px solid ${border}` }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${s.color}14` }}
                  >
                    <s.icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: ink }}>{s.label}</p>
                    <p className="text-xl font-bold" style={{ color: navy }}>{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ backgroundColor: '#F8FAFC' }}>
                      {['เลขที่', 'โครงการ', 'ผลิตภัณฑ์', 'ประเภทคำขอ', 'ขอบเขต', 'วันที่ขอ', 'สถานะ', 'จัดการ'].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                          style={{ color: ink, borderBottom: `1px solid ${border}` }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map((r) => (
                      <tr
                        key={r.id}
                        className="transition-colors hover:bg-slate-50"
                        style={{ borderBottom: `1px solid ${border}` }}
                      >
                        <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>{r.id}</td>
                        <td className="px-4 py-3 font-medium" style={{ color: navy }}>{r.project}</td>
                        <td className="px-4 py-3" style={{ color: ink }}>{r.product}</td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: requestTypeColors[r.requestType].bg, color: requestTypeColors[r.requestType].text }}
                          >
                            {r.requestType}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs" style={{ color: ink }}>{r.scope}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{r.requestDate}</td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: statusColors[r.status].bg, color: statusColors[r.status].text }}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            to={`/activation/${r.id}`}
                            className="inline-flex items-center gap-1 text-xs font-medium hover:opacity-80"
                            style={{ color: azure }}
                          >
                            ดูรายละเอียด
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredRequests.length === 0 && (
                <div className="py-12 text-center text-sm" style={{ color: ink }}>
                  ไม่พบคำขอที่ตรงกับเงื่อนไข
                </div>
              )}
            </div>
          </>
        )}

        {/* Tab 2: Approval Inbox */}
        {activeTab === 'approval' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC' }}>
                    {['เลขที่', 'โครงการ', 'ผลิตภัณฑ์', 'ประเภท', 'ขั้นตอนปัจจุบัน', 'SLA วัน', 'สถานะ', 'ดำเนินการ'].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                        style={{ color: ink, borderBottom: `1px solid ${border}` }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {approvalItems.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-slate-50"
                      style={{ borderBottom: `1px solid ${border}` }}
                    >
                      <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>{item.id}</td>
                      <td className="px-4 py-3 font-medium" style={{ color: navy }}>{item.project}</td>
                      <td className="px-4 py-3" style={{ color: ink }}>{item.product}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: requestTypeColors[item.requestType].bg, color: requestTypeColors[item.requestType].text }}
                        >
                          {item.requestType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium" style={{ color: ink }}>{item.currentStep}</td>
                      <td className="px-4 py-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: item.status === 'Overdue' ? govRed : ink }}
                        >
                          {item.slaDays} วัน
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: item.status === 'Overdue' ? '#FFF1F2' : '#FFFBEB',
                            color: item.status === 'Overdue' ? govRed : warning,
                          }}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium text-white transition-colors hover:opacity-90"
                            style={{ backgroundColor: green }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            อนุมัติ
                          </button>
                          <button
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium text-white transition-colors hover:opacity-90"
                            style={{ backgroundColor: govRed }}
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            ปฏิเสธ
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: สถานะ License */}
        {activeTab === 'license' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC' }}>
                    {['โครงการ', 'ผลิตภัณฑ์', 'ประเภท', 'ขอบเขต', 'วันเริ่ม', 'วันหมดอายุ', 'สถานะ', 'จัดการ'].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                        style={{ color: ink, borderBottom: `1px solid ${border}` }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {licenseItems.map((item, idx) => (
                    <tr
                      key={idx}
                      className="transition-colors hover:bg-slate-50"
                      style={{ borderBottom: `1px solid ${border}` }}
                    >
                      <td className="px-4 py-3 font-medium" style={{ color: navy }}>{item.project}</td>
                      <td className="px-4 py-3" style={{ color: ink }}>{item.product}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: '#EFF6FF', color: azure }}
                        >
                          {item.licenseType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: ink }}>{item.scope}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{item.startDate}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{item.endDate}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: licenseStatusColors[item.status].bg, color: licenseStatusColors[item.status].text }}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/activation/license/${idx}`}
                          className="inline-flex items-center gap-1 text-xs font-medium hover:opacity-80"
                          style={{ color: azure }}
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          จัดการ
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
