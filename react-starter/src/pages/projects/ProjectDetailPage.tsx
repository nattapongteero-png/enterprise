import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  FileText,
  Shield,
  MessageSquare,
  AlertTriangle,
  FolderOpen,
  Package,
  Plus,
  Download,
  Upload,
  ExternalLink,
  Clock,
  CheckCircle2,
  XCircle,
  Info,
} from 'lucide-react';

/* ── colour tokens ── */
const navy = '#1E293B';
const azure = '#0284C7';
const govRed = '#BE123C';
const green = '#0D9488';
const ink = '#334155';
const border = '#E2E8F0';
const warning = '#F59E0B';

/* ── helpers ── */
const fmt = (n: number) =>
  new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', minimumFractionDigits: 0 }).format(n);

/* ── tab definitions ── */
const tabs = [
  { key: 'overview', label: 'ภาพรวม', icon: TrendingUp },
  { key: 'products', label: 'ผลิตภัณฑ์', icon: Package },
  { key: 'team', label: 'ทีมงาน', icon: Users },
  { key: 'contract', label: 'สัญญา', icon: FileText },
  { key: 'guarantee', label: 'ค้ำประกัน', icon: Shield },
  { key: 'comms', label: 'Communication Log', icon: MessageSquare },
  { key: 'risk', label: 'Risk / Exception', icon: AlertTriangle },
  { key: 'docs', label: 'เอกสาร', icon: FolderOpen },
] as const;

type TabKey = (typeof tabs)[number]['key'];

/* ═══════════════════════════════════════════
   TAB: ภาพรวม (Overview)
   ═══════════════════════════════════════════ */
function OverviewTab() {
  const metrics = [
    { label: 'ระยะเวลาสัญญา', value: '12 เดือน', sub: '01 มี.ค. 68 — 28 ก.พ. 69', icon: Calendar, color: azure },
    { label: 'ทีมงานทั้งหมด', value: '14 คน', sub: 'จาก 3 ผลิตภัณฑ์', icon: Users, color: green },
    { label: 'มูลค่าสัญญา', value: fmt(15500000), sub: 'รวม VAT 7%', icon: DollarSign, color: navy },
    { label: 'ความคืบหน้า', value: '35%', sub: 'ติดตั้ง Phase 1', icon: TrendingUp, color: warning },
  ];

  const activities = [
    { date: '20 มี.ค. 2569', text: 'ส่ง Activation Request สำหรับ HIS Module', who: 'สมชาย ใจดี', color: azure },
    { date: '18 มี.ค. 2569', text: 'เยี่ยมไซต์ครั้งที่ 3 — ติดตั้ง Server', who: 'สุภาพร รักงาน', color: green },
    { date: '15 มี.ค. 2569', text: 'ประชุม Kick-off กับลูกค้า', who: 'วิชัย มั่นคง', color: navy },
    { date: '12 มี.ค. 2569', text: 'อนุมัติ LG ค้ำประกันสัญญา', who: 'ระบบอัตโนมัติ', color: warning },
    { date: '10 มี.ค. 2569', text: 'สร้างโครงการในระบบ', who: 'Admin', color: ink },
  ];

  return (
    <div className="space-y-6">
      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl p-5" style={{ border: `1px solid ${border}` }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${m.color}14` }}>
                <m.icon className="w-4.5 h-4.5" style={{ color: m.color }} />
              </div>
              <span className="text-xs font-medium" style={{ color: ink }}>{m.label}</span>
            </div>
            <p className="text-lg font-bold" style={{ color: navy }}>{m.value}</p>
            <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6" style={{ border: `1px solid ${border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: navy }}>กิจกรรมล่าสุด</h3>
          <div className="space-y-4">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full mt-1.5" style={{ backgroundColor: a.color }} />
                  {i < activities.length - 1 && <div className="w-px flex-1 mt-1" style={{ backgroundColor: border }} />}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium" style={{ color: navy }}>{a.text}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{a.date} — {a.who}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl p-6" style={{ border: `1px solid ${border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: navy }}>ลิงก์ด่วน</h3>
          <div className="space-y-2">
            {[
              { label: 'สร้าง Visit Report', href: '/visits/create' },
              { label: 'สร้าง Activation Request', href: '/activation/create' },
              { label: 'เพิ่มเอกสาร', href: '#' },
              { label: 'บันทึก Communication', href: '#' },
            ].map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-slate-50"
                style={{ color: azure, border: `1px solid ${border}` }}
              >
                <Plus className="w-3.5 h-3.5" />
                {link.label}
                <ExternalLink className="w-3 h-3 ml-auto opacity-40" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: ผลิตภัณฑ์ (Products)
   ═══════════════════════════════════════════ */
function ProductsTab() {
  const products = [
    { name: 'Hospital Information System (HIS)', pkg: 'Enterprise', revisitQuota: '12 ครั้ง/ปี', warranty: '2 ปี', status: 'Active' },
    { name: 'Radiology Information System (RIS)', pkg: 'Standard', revisitQuota: '8 ครั้ง/ปี', warranty: '1 ปี', status: 'Active' },
    { name: 'Pharmacy Management', pkg: 'Standard', revisitQuota: '6 ครั้ง/ปี', warranty: '1 ปี', status: 'Pending' },
  ];

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC' }}>
              {['ผลิตภัณฑ์', 'แพ็กเกจ', 'Revisit Quota', 'Warranty', 'สถานะ'].map((h) => (
                <th key={h} className="px-5 py-3 text-left font-semibold" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.name} style={{ borderBottom: `1px solid ${border}` }}>
                <td className="px-5 py-3.5 font-medium" style={{ color: navy }}>{p.name}</td>
                <td className="px-5 py-3.5" style={{ color: ink }}>{p.pkg}</td>
                <td className="px-5 py-3.5" style={{ color: ink }}>{p.revisitQuota}</td>
                <td className="px-5 py-3.5" style={{ color: ink }}>{p.warranty}</td>
                <td className="px-5 py-3.5">
                  <span
                    className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: p.status === 'Active' ? '#ECFDF5' : '#FFFBEB',
                      color: p.status === 'Active' ? green : warning,
                    }}
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: ทีมงาน (Team)
   ═══════════════════════════════════════════ */
function TeamTab() {
  const groups = [
    {
      product: 'HIS',
      members: [
        { name: 'สมชาย ใจดี', level: 'Senior', start: '2025-03-01', end: '2026-02-28', type: 'Full-time' },
        { name: 'สุภาพร รักงาน', level: 'Mid', start: '2025-03-01', end: '2026-02-28', type: 'Full-time' },
        { name: 'ณัฐพงษ์ เก่งกล้า', level: 'Junior', start: '2025-04-01', end: '2025-12-31', type: 'Part-time' },
      ],
    },
    {
      product: 'RIS',
      members: [
        { name: 'วิชัย มั่นคง', level: 'Senior', start: '2025-04-15', end: '2026-04-14', type: 'Full-time' },
        { name: 'ปิยะ สร้างสรรค์', level: 'Mid', start: '2025-04-15', end: '2026-04-14', type: 'Full-time' },
      ],
    },
    {
      product: 'Pharmacy',
      members: [
        { name: 'กนกวรรณ พัฒนา', level: 'Senior', start: '2025-05-01', end: '2026-02-28', type: 'Full-time' },
        { name: 'ธนกฤต เชี่ยวชาญ', level: 'Junior', start: '2025-06-01', end: '2025-12-31', type: 'Part-time' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.product} className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
          <div className="px-5 py-3 font-semibold text-sm" style={{ color: navy, backgroundColor: '#F8FAFC', borderBottom: `1px solid ${border}` }}>
            {g.product}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {['ชื่อ', 'ระดับ', 'วันเริ่ม', 'วันสิ้นสุด', 'ประเภท'].map((h) => (
                    <th key={h} className="px-5 py-2.5 text-left font-medium text-xs" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.members.map((m) => (
                  <tr key={m.name} style={{ borderBottom: `1px solid ${border}` }}>
                    <td className="px-5 py-3 font-medium" style={{ color: navy }}>{m.name}</td>
                    <td className="px-5 py-3" style={{ color: ink }}>{m.level}</td>
                    <td className="px-5 py-3 text-xs" style={{ color: ink }}>{m.start}</td>
                    <td className="px-5 py-3 text-xs" style={{ color: ink }}>{m.end}</td>
                    <td className="px-5 py-3">
                      <span
                        className="inline-block px-2 py-0.5 rounded text-xs font-medium"
                        style={{
                          backgroundColor: m.type === 'Full-time' ? '#ECFDF5' : '#EFF6FF',
                          color: m.type === 'Full-time' ? green : azure,
                        }}
                      >
                        {m.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: สัญญา (Contract)
   ═══════════════════════════════════════════ */
function ContractTab() {
  const fields = [
    { label: 'เลขที่สัญญา', value: 'CT-2569-001' },
    { label: 'ประเภทโครงการ', value: 'ติดตั้งใหม่' },
    { label: 'มูลค่าสัญญา (รวม VAT)', value: fmt(15500000) },
    { label: 'มูลค่าสัญญา (ไม่รวม VAT)', value: fmt(14485981) },
    { label: 'อัตรา VAT', value: '7%' },
    { label: 'วันเริ่มสัญญา', value: '01 มี.ค. 2568' },
    { label: 'วันสิ้นสุดสัญญา', value: '28 ก.พ. 2569' },
    { label: 'ผู้รับผิดชอบ', value: 'สมชาย ใจดี' },
  ];

  const bonds = [
    { type: 'ค้ำประกันสัญญา', no: 'LG-001-2569', bank: 'ธ.กรุงเทพ', amount: 1550000, start: '2025-03-01', end: '2026-05-31', status: 'Active' },
    { type: 'ค้ำประกันผลงาน', no: 'LG-002-2569', bank: 'ธ.กสิกรไทย', amount: 775000, start: '2026-03-01', end: '2027-02-28', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6" style={{ border: `1px solid ${border}` }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: navy }}>ข้อมูลสัญญา</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
          {fields.map((f) => (
            <div key={f.label}>
              <p className="text-xs font-medium mb-1" style={{ color: '#94A3B8' }}>{f.label}</p>
              <p className="text-sm font-medium" style={{ color: navy }}>{f.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
        <div className="px-5 py-3 font-semibold text-sm" style={{ color: navy, borderBottom: `1px solid ${border}` }}>
          หนังสือค้ำประกัน
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC' }}>
                {['ประเภท', 'เลข LG', 'ธนาคาร', 'จำนวนเงิน', 'วันเริ่ม', 'วันสิ้นสุด', 'สถานะ'].map((h) => (
                  <th key={h} className="px-5 py-2.5 text-left font-medium text-xs" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bonds.map((b) => (
                <tr key={b.no} style={{ borderBottom: `1px solid ${border}` }}>
                  <td className="px-5 py-3 font-medium" style={{ color: navy }}>{b.type}</td>
                  <td className="px-5 py-3 font-mono text-xs" style={{ color: azure }}>{b.no}</td>
                  <td className="px-5 py-3" style={{ color: ink }}>{b.bank}</td>
                  <td className="px-5 py-3 text-right font-medium" style={{ color: navy }}>{fmt(b.amount)}</td>
                  <td className="px-5 py-3 text-xs" style={{ color: ink }}>{b.start}</td>
                  <td className="px-5 py-3 text-xs" style={{ color: ink }}>{b.end}</td>
                  <td className="px-5 py-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: b.status === 'Active' ? '#ECFDF5' : '#FFFBEB', color: b.status === 'Active' ? green : warning }}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: ค้ำประกัน (Guarantee)
   ═══════════════════════════════════════════ */
function GuaranteeTab() {
  const bonds = [
    { type: 'ค้ำประกันสัญญา (Performance Bond)', no: 'LG-001-2569', bank: 'ธนาคารกรุงเทพ', amount: 1550000, start: '2025-03-01', end: '2026-05-31', status: 'Active' },
    { type: 'ค้ำประกันผลงาน (Retention Bond)', no: 'LG-002-2569', bank: 'ธนาคารกสิกรไทย', amount: 775000, start: '2026-03-01', end: '2027-02-28', status: 'Pending' },
    { type: 'ค้ำประกันเงินล่วงหน้า (Advance Bond)', no: 'LG-003-2569', bank: 'ธนาคารไทยพาณิชย์', amount: 2325000, start: '2025-03-01', end: '2025-09-30', status: 'Released' },
  ];

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC' }}>
              {['ประเภท', 'เลข LG', 'ธนาคาร', 'จำนวนเงิน', 'วันเริ่ม', 'วันสิ้นสุด', 'สถานะ'].map((h) => (
                <th key={h} className="px-5 py-3 text-left font-semibold" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bonds.map((b) => {
              const statusStyle = b.status === 'Active'
                ? { bg: '#ECFDF5', text: green }
                : b.status === 'Pending'
                ? { bg: '#FFFBEB', text: warning }
                : { bg: '#F1F5F9', text: '#64748B' };

              return (
                <tr key={b.no} style={{ borderBottom: `1px solid ${border}` }}>
                  <td className="px-5 py-3.5 font-medium" style={{ color: navy }}>{b.type}</td>
                  <td className="px-5 py-3.5 font-mono text-xs" style={{ color: azure }}>{b.no}</td>
                  <td className="px-5 py-3.5" style={{ color: ink }}>{b.bank}</td>
                  <td className="px-5 py-3.5 text-right font-medium" style={{ color: navy }}>{fmt(b.amount)}</td>
                  <td className="px-5 py-3.5 text-xs" style={{ color: ink }}>{b.start}</td>
                  <td className="px-5 py-3.5 text-xs" style={{ color: ink }}>{b.end}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: Communication Log
   ═══════════════════════════════════════════ */
function CommsTab() {
  const logs = [
    { date: '20 มี.ค. 2569', channel: 'Email', subject: 'แจ้งกำหนดการติดตั้ง Phase 1', sender: 'สมชาย ใจดี', status: 'Sent' },
    { date: '18 มี.ค. 2569', channel: 'ประชุม', subject: 'Kick-off Meeting', sender: 'วิชัย มั่นคง', status: 'Completed' },
    { date: '15 มี.ค. 2569', channel: 'โทรศัพท์', subject: 'ยืนยันวันติดตั้ง Server', sender: 'สุภาพร รักงาน', status: 'Completed' },
    { date: '12 มี.ค. 2569', channel: 'Email', subject: 'ส่งเอกสาร TOR ฉบับแก้ไข', sender: 'สมชาย ใจดี', status: 'Sent' },
    { date: '10 มี.ค. 2569', channel: 'LINE', subject: 'นัดหมายเยี่ยมไซต์', sender: 'กนกวรรณ พัฒนา', status: 'Read' },
  ];

  const statusStyle = (s: string) => {
    if (s === 'Sent') return { bg: '#EFF6FF', text: azure };
    if (s === 'Completed') return { bg: '#ECFDF5', text: green };
    return { bg: '#F1F5F9', text: ink };
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC' }}>
              {['วันที่', 'ช่องทาง', 'เรื่อง', 'ผู้ส่ง', 'สถานะ'].map((h) => (
                <th key={h} className="px-5 py-3 text-left font-semibold" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {logs.map((l, i) => {
              const ss = statusStyle(l.status);
              return (
                <tr key={i} style={{ borderBottom: `1px solid ${border}` }}>
                  <td className="px-5 py-3.5 whitespace-nowrap text-xs" style={{ color: ink }}>{l.date}</td>
                  <td className="px-5 py-3.5" style={{ color: ink }}>{l.channel}</td>
                  <td className="px-5 py-3.5 font-medium" style={{ color: navy }}>{l.subject}</td>
                  <td className="px-5 py-3.5" style={{ color: ink }}>{l.sender}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: ss.bg, color: ss.text }}>
                      {l.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: Risk / Exception
   ═══════════════════════════════════════════ */
function RiskTab() {
  const items = [
    { id: 'RSK-001', title: 'Server delivery delayed by vendor', severity: 'High', status: 'Open', date: '15 มี.ค. 2569', owner: 'สมชาย ใจดี' },
    { id: 'RSK-002', title: 'Scope change request from customer — additional OPD module', severity: 'Medium', status: 'Under Review', date: '18 มี.ค. 2569', owner: 'วิชัย มั่นคง' },
    { id: 'EXC-001', title: 'Budget exception: additional hardware cost ฿350,000', severity: 'High', status: 'Approved', date: '12 มี.ค. 2569', owner: 'ผู้บริหาร' },
    { id: 'RSK-003', title: 'Key staff resource conflict with PRJ-2569-004', severity: 'Low', status: 'Mitigated', date: '10 มี.ค. 2569', owner: 'สุภาพร รักงาน' },
  ];

  const sevColors: Record<string, { bg: string; text: string }> = {
    Low: { bg: '#ECFDF5', text: green },
    Medium: { bg: '#FFFBEB', text: warning },
    High: { bg: '#FFF1F2', text: govRed },
    Critical: { bg: '#FFF1F2', text: govRed },
  };

  const statusIcons: Record<string, typeof CheckCircle2> = {
    Open: AlertTriangle,
    'Under Review': Clock,
    Approved: CheckCircle2,
    Mitigated: CheckCircle2,
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const sev = sevColors[item.severity] || sevColors.Medium;
        const StatusIcon = statusIcons[item.status] || Info;
        return (
          <div key={item.id} className="bg-white rounded-xl p-5 flex items-start gap-4" style={{ border: `1px solid ${border}` }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: sev.bg }}>
              <StatusIcon className="w-4.5 h-4.5" style={{ color: sev.text }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs" style={{ color: azure }}>{item.id}</span>
                <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold" style={{ backgroundColor: sev.bg, color: sev.text }}>
                  {item.severity}
                </span>
                <span className="inline-block px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: '#F1F5F9', color: ink }}>
                  {item.status}
                </span>
              </div>
              <p className="text-sm font-medium mt-1" style={{ color: navy }}>{item.title}</p>
              <p className="text-xs mt-1" style={{ color: '#94A3B8' }}>{item.date} — {item.owner}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════
   TAB: เอกสาร (Documents)
   ═══════════════════════════════════════════ */
function DocsTab() {
  const docs = [
    { name: 'TOR ฉบับแก้ไขครั้งที่ 2', type: 'TOR', status: 'Approved', date: '12 มี.ค. 2569' },
    { name: 'สัญญาจ้าง CT-2569-001', type: 'สัญญา', status: 'Signed', date: '01 มี.ค. 2569' },
    { name: 'แบบฟอร์ม Kick-off Checklist', type: 'Checklist', status: 'Completed', date: '18 มี.ค. 2569' },
    { name: 'Site Survey Report', type: 'Report', status: 'Draft', date: '20 มี.ค. 2569' },
    { name: 'หนังสือค้ำประกัน LG-001-2569', type: 'LG', status: 'Active', date: '01 มี.ค. 2569' },
  ];

  const statusStyle = (s: string) => {
    if (s === 'Approved' || s === 'Signed' || s === 'Active') return { bg: '#ECFDF5', text: green };
    if (s === 'Completed') return { bg: '#EFF6FF', text: azure };
    if (s === 'Draft') return { bg: '#FFFBEB', text: warning };
    return { bg: '#F1F5F9', text: ink };
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
      <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${border}` }}>
        <h3 className="text-sm font-semibold" style={{ color: navy }}>เอกสารโครงการ</h3>
        <button
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
          style={{ backgroundColor: azure }}
        >
          <Upload className="w-3.5 h-3.5" />
          อัปโหลดเอกสาร
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC' }}>
              {['ชื่อเอกสาร', 'ประเภท', 'สถานะ', 'วันที่', 'จัดการ'].map((h) => (
                <th key={h} className="px-5 py-2.5 text-left font-medium text-xs" style={{ color: ink, borderBottom: `1px solid ${border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {docs.map((d, i) => {
              const ss = statusStyle(d.status);
              return (
                <tr key={i} style={{ borderBottom: `1px solid ${border}` }}>
                  <td className="px-5 py-3 font-medium" style={{ color: navy }}>{d.name}</td>
                  <td className="px-5 py-3">
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: '#F1F5F9', color: ink }}>
                      {d.type}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: ss.bg, color: ss.text }}>
                      {d.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs whitespace-nowrap" style={{ color: ink }}>{d.date}</td>
                  <td className="px-5 py-3">
                    <button className="inline-flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80" style={{ color: azure }}>
                      <Download className="w-3.5 h-3.5" />
                      ดาวน์โหลด
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN: ProjectDetailPage
   ═══════════════════════════════════════════ */
export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  const tabContent: Record<TabKey, React.ReactNode> = {
    overview: <OverviewTab />,
    products: <ProductsTab />,
    team: <TeamTab />,
    contract: <ContractTab />,
    guarantee: <GuaranteeTab />,
    comms: <CommsTab />,
    risk: <RiskTab />,
    docs: <DocsTab />,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Back */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors hover:opacity-80"
          style={{ color: ink }}
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปหน้ารายการโครงการ
        </Link>

        {/* Project Header */}
        <div className="bg-white rounded-xl p-6 mb-6" style={{ border: `1px solid ${border}` }}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-sm font-medium" style={{ color: azure }}>PRJ-2569-001</span>
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: '#ECFDF5', color: green }}
                >
                  Active
                </span>
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: '#FFF7ED', color: '#EA580C' }}
                >
                  High Risk
                </span>
              </div>
              <h1 className="text-xl font-bold" style={{ color: navy }}>
                ระบบ HIS โรงพยาบาลกรุงเทพ
              </h1>
              <p className="text-sm mt-1" style={{ color: ink }}>
                ลูกค้า: รพ.กรุงเทพ
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium" style={{ color: '#94A3B8' }}>มูลค่าสัญญา</p>
              <p className="text-2xl font-bold" style={{ color: navy }}>
                {fmt(15500000)}
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 overflow-x-auto" style={{ borderBottom: `2px solid ${border}` }}>
          <div className="flex gap-1 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="relative flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                  style={{
                    color: isActive ? azure : ink,
                    borderBottom: isActive ? `2px solid ${azure}` : '2px solid transparent',
                    marginBottom: '-2px',
                  }}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {tabContent[activeTab]}
      </div>
    </div>
  );
}
