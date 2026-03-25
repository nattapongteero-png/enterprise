import { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  Plus,
  Filter,
  ChevronRight,
  FolderKanban,
  Activity,
  CheckCircle2,
  PauseCircle,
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
type RiskTier = 'Low' | 'Medium' | 'High' | 'Critical';
type Status = 'Active' | 'Completed' | 'On Hold';

interface Project {
  id: string;
  code: string;
  name: string;
  customer: string;
  contractValue: number;
  startDate: string;
  endDate: string;
  riskTier: RiskTier;
  status: Status;
}

/* ── mock data ── */
const projects: Project[] = [
  { id: '1', code: 'PRJ-2569-001', name: 'ระบบ HIS โรงพยาบาลกรุงเทพ', customer: 'รพ.กรุงเทพ', contractValue: 15500000, startDate: '2025-03-01', endDate: '2026-02-28', riskTier: 'High', status: 'Active' },
  { id: '2', code: 'PRJ-2569-002', name: 'ระบบ RIS โรงพยาบาลรามาธิบดี', customer: 'รพ.รามาธิบดี', contractValue: 8200000, startDate: '2025-04-15', endDate: '2026-04-14', riskTier: 'Medium', status: 'Active' },
  { id: '3', code: 'PRJ-2569-003', name: 'ระบบ Pharmacy โรงพยาบาลจุฬาลงกรณ์', customer: 'รพ.จุฬาลงกรณ์', contractValue: 5400000, startDate: '2025-01-10', endDate: '2025-12-31', riskTier: 'Low', status: 'Active' },
  { id: '4', code: 'PRJ-2569-004', name: 'ระบบ LIS โรงพยาบาลศิริราช', customer: 'รพ.ศิริราช', contractValue: 12800000, startDate: '2024-06-01', endDate: '2025-05-31', riskTier: 'Critical', status: 'Active' },
  { id: '5', code: 'PRJ-2568-010', name: 'ระบบ EMR โรงพยาบาลบำรุงราษฎร์', customer: 'รพ.บำรุงราษฎร์', contractValue: 22000000, startDate: '2024-01-15', endDate: '2025-01-14', riskTier: 'Low', status: 'Completed' },
  { id: '6', code: 'PRJ-2568-011', name: 'ระบบ PACS โรงพยาบาลพญาไท', customer: 'รพ.พญาไท', contractValue: 9500000, startDate: '2024-03-01', endDate: '2025-02-28', riskTier: 'Medium', status: 'Completed' },
  { id: '7', code: 'PRJ-2569-005', name: 'ระบบ Nursing โรงพยาบาลธรรมศาสตร์', customer: 'รพ.ธรรมศาสตร์', contractValue: 6700000, startDate: '2025-02-01', endDate: '2025-08-31', riskTier: 'High', status: 'On Hold' },
  { id: '8', code: 'PRJ-2569-006', name: 'ระบบ OPD โรงพยาบาลเจ้าพระยา', customer: 'รพ.เจ้าพระยา', contractValue: 4300000, startDate: '2025-05-01', endDate: '2026-04-30', riskTier: 'Low', status: 'Active' },
];

/* ── helpers ── */
const fmt = (n: number) =>
  new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', minimumFractionDigits: 0 }).format(n);

const riskColors: Record<RiskTier, { bg: string; text: string }> = {
  Low: { bg: '#ECFDF5', text: green },
  Medium: { bg: '#FFFBEB', text: warning },
  High: { bg: '#FFF7ED', text: '#EA580C' },
  Critical: { bg: '#FFF1F2', text: govRed },
};

const statusColors: Record<Status, { bg: string; text: string }> = {
  Active: { bg: '#ECFDF5', text: green },
  Completed: { bg: '#EFF6FF', text: azure },
  'On Hold': { bg: '#FFF7ED', text: '#EA580C' },
};

/* ── component ── */
export default function ProjectListPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ทั้งหมด');

  const filtered = projects.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase()) ||
      p.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ทั้งหมด' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'ทั้งหมด', value: 42, icon: FolderKanban, color: navy },
    { label: 'Active', value: 28, icon: Activity, color: azure },
    { label: 'Completed', value: 10, icon: CheckCircle2, color: green },
    { label: 'On Hold', value: 4, icon: PauseCircle, color: warning },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-6" style={{ color: navy }}>
          โครงการทั้งหมด
        </h1>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: ink }} />
            <input
              type="text"
              placeholder="ค้นหาโครงการ..."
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
              <option>Active</option>
              <option>Completed</option>
              <option>On Hold</option>
            </select>
          </div>

          <Link
            to="/projects/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: azure }}
          >
            <Plus className="w-4 h-4" />
            สร้างโครงการ
          </Link>
        </div>

        {/* Stats Row */}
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
                <p className="text-xs font-medium" style={{ color: ink }}>
                  {s.label}
                </p>
                <p className="text-xl font-bold" style={{ color: navy }}>
                  {s.value}
                </p>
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
                  {['รหัสโครงการ', 'ชื่อโครงการ', 'ลูกค้า', 'มูลค่าสัญญา', 'วันเริ่ม-สิ้นสุด', 'Risk Tier', 'สถานะ', 'จัดการ'].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                        style={{ color: ink, borderBottom: `1px solid ${border}` }}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="transition-colors hover:bg-slate-50 cursor-pointer"
                    style={{ borderBottom: `1px solid ${border}` }}
                  >
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>
                      <Link to={`/projects/${p.id}`} className="hover:underline">
                        {p.code}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: navy }}>
                      <Link to={`/projects/${p.id}`} className="hover:underline">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3" style={{ color: ink }}>
                      {p.customer}
                    </td>
                    <td className="px-4 py-3 text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                      {fmt(p.contractValue)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>
                      {p.startDate} — {p.endDate}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: riskColors[p.riskTier].bg,
                          color: riskColors[p.riskTier].text,
                        }}
                      >
                        {p.riskTier}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: statusColors[p.status].bg,
                          color: statusColors[p.status].text,
                        }}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/projects/${p.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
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

          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm" style={{ color: ink }}>
              ไม่พบโครงการที่ตรงกับเงื่อนไข
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
