import { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  Gift,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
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
type MemoStatus = 'Draft' | 'Submitted' | 'Approved' | 'Delivered' | 'Rejected';
type DeliveryStatus = 'รอส่งมอบ' | 'ส่งมอบแล้ว' | 'ยังไม่ครบ' | 'รอใบส่งมอบ';
type Tab = 'memos' | 'approval' | 'summary' | 'delivery';

interface DonationMemo {
  id: string;
  project: string;
  requestDate: string;
  requester: string;
  purpose: string;
  totalCost: number;
  status: MemoStatus;
}

interface ApprovalMemo {
  id: string;
  project: string;
  totalCost: number;
  requester: string;
  submitDate: string;
}

interface SummaryRow {
  project: string;
  giftPackage: string;
  additionalDonation: string;
  totalCost: number;
  deliveryStatus: string;
}

interface DeliveryRow {
  memo: string;
  item: string;
  quantity: number;
  cost: number;
  onsiteRequired: boolean;
  expenseRequired: boolean;
  deliveryDate: string;
  status: DeliveryStatus;
}

/* ── mock data ── */
const memos: DonationMemo[] = [
  { id: 'DON-2569-001', project: 'ระบบ HIS รพ.กรุงเทพ', requestDate: '2025-11-01', requester: 'สมชาย วงศ์ไทย', purpose: 'ของแถมตามสัญญา', totalCost: 250000, status: 'Approved' },
  { id: 'DON-2569-002', project: 'ระบบ RIS รพ.รามาธิบดี', requestDate: '2025-11-05', requester: 'สมหญิง จันทร์ดี', purpose: 'บริจาคอุปกรณ์ IT', totalCost: 180000, status: 'Submitted' },
  { id: 'DON-2569-003', project: 'ระบบ Pharmacy รพ.จุฬาฯ', requestDate: '2025-11-10', requester: 'วิชัย ศรีสุข', purpose: 'ของแถมเพิ่มเติม', totalCost: 95000, status: 'Draft' },
  { id: 'DON-2569-004', project: 'ระบบ LIS รพ.ศิริราช', requestDate: '2025-10-20', requester: 'พรทิพย์ แสงทอง', purpose: 'บริจาคซอฟต์แวร์', totalCost: 450000, status: 'Delivered' },
  { id: 'DON-2569-005', project: 'ระบบ EMR รพ.บำรุงราษฎร์', requestDate: '2025-09-15', requester: 'ธนา กิจเจริญ', purpose: 'ของแถมตามสัญญา', totalCost: 320000, status: 'Rejected' },
  { id: 'DON-2569-006', project: 'ระบบ PACS รพ.พญาไท', requestDate: '2025-11-12', requester: 'อรุณ มาลี', purpose: 'บริจาคเครื่องพิมพ์', totalCost: 75000, status: 'Submitted' },
];

const approvalMemos: ApprovalMemo[] = [
  { id: 'DON-2569-002', project: 'ระบบ RIS รพ.รามาธิบดี', totalCost: 180000, requester: 'สมหญิง จันทร์ดี', submitDate: '2025-11-05' },
  { id: 'DON-2569-006', project: 'ระบบ PACS รพ.พญาไท', totalCost: 75000, requester: 'อรุณ มาลี', submitDate: '2025-11-12' },
  { id: 'DON-2569-007', project: 'ระบบ OR รพ.มหาราช', totalCost: 210000, requester: 'กมล สุวรรณ', submitDate: '2025-11-14' },
];

const summaryRows: SummaryRow[] = [
  { project: 'ระบบ HIS รพ.กรุงเทพ', giftPackage: 'Workstation x3, Printer x2', additionalDonation: 'UPS x1', totalCost: 250000, deliveryStatus: 'ส่งมอบแล้ว' },
  { project: 'ระบบ RIS รพ.รามาธิบดี', giftPackage: 'Monitor x5', additionalDonation: 'Scanner x2', totalCost: 180000, deliveryStatus: 'รอส่งมอบ' },
  { project: 'ระบบ LIS รพ.ศิริราช', giftPackage: 'License Add-on x10', additionalDonation: '-', totalCost: 450000, deliveryStatus: 'ส่งมอบแล้ว' },
  { project: 'ระบบ PACS รพ.พญาไท', giftPackage: 'Printer x3', additionalDonation: '-', totalCost: 75000, deliveryStatus: 'รอส่งมอบ' },
  { project: 'ระบบ Pharmacy รพ.จุฬาฯ', giftPackage: 'Tablet x5', additionalDonation: 'Case x5', totalCost: 95000, deliveryStatus: 'รอส่งมอบ' },
];

const deliveryRows: DeliveryRow[] = [
  { memo: 'DON-2569-001', item: 'Workstation', quantity: 3, cost: 150000, onsiteRequired: true, expenseRequired: true, deliveryDate: '2025-12-01', status: 'ส่งมอบแล้ว' },
  { memo: 'DON-2569-001', item: 'Printer', quantity: 2, cost: 60000, onsiteRequired: true, expenseRequired: false, deliveryDate: '2025-12-01', status: 'ส่งมอบแล้ว' },
  { memo: 'DON-2569-002', item: 'Monitor', quantity: 5, cost: 125000, onsiteRequired: true, expenseRequired: true, deliveryDate: '2025-12-15', status: 'รอส่งมอบ' },
  { memo: 'DON-2569-002', item: 'Scanner', quantity: 2, cost: 55000, onsiteRequired: false, expenseRequired: false, deliveryDate: '2025-12-15', status: 'รอส่งมอบ' },
  { memo: 'DON-2569-004', item: 'License Add-on', quantity: 10, cost: 450000, onsiteRequired: false, expenseRequired: false, deliveryDate: '2025-11-01', status: 'ส่งมอบแล้ว' },
  { memo: 'DON-2569-006', item: 'Printer', quantity: 3, cost: 75000, onsiteRequired: true, expenseRequired: true, deliveryDate: '2025-12-20', status: 'รอใบส่งมอบ' },
];

/* ── helpers ── */
const fmt = (n: number) =>
  new Intl.NumberFormat('th-TH', { minimumFractionDigits: 0 }).format(n);

const memoStatusColors: Record<MemoStatus, { bg: string; text: string }> = {
  Draft: { bg: '#F1F5F9', text: ink },
  Submitted: { bg: '#EFF6FF', text: azure },
  Approved: { bg: '#ECFDF5', text: green },
  Delivered: { bg: '#ECFDF5', text: green },
  Rejected: { bg: '#FFF1F2', text: govRed },
};

const deliveryStatusColor = (s: string) => {
  if (s === 'ส่งมอบแล้ว') return { bg: '#ECFDF5', text: green };
  if (s === 'รอใบส่งมอบ') return { bg: '#FFFBEB', text: warning };
  return { bg: '#F1F5F9', text: ink };
};

/* ── component ── */
export default function DonationListPage() {
  const [activeTab, setActiveTab] = useState<Tab>('memos');
  const [search, setSearch] = useState('');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'memos', label: 'รายการ Memo' },
    { key: 'approval', label: 'อนุมัติ Memo' },
    { key: 'summary', label: 'สรุปของแถม/บริจาค' },
    { key: 'delivery', label: 'ติดตามการส่งมอบ' },
  ];

  const filteredMemos = memos.filter((m) =>
    m.id.toLowerCase().includes(search.toLowerCase()) ||
    m.project.toLowerCase().includes(search.toLowerCase()) ||
    m.requester.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-6" style={{ color: navy }}>
          Donation Memo
        </h1>

        {/* Zero Tolerance Banner */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-lg mb-6"
          style={{ backgroundColor: '#FFF1F2', border: `1px solid ${govRed}33` }}
        >
          <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: govRed }} />
          <span className="text-sm font-medium" style={{ color: govRed }}>
            Donation ทุกรายการต้องมี Memo ผ่านการอนุมัติจาก Executive
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b overflow-x-auto" style={{ borderColor: border }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-4 py-2.5 text-sm font-medium transition-colors relative whitespace-nowrap"
              style={{
                color: activeTab === tab.key ? azure : ink,
                borderBottom: activeTab === tab.key ? `2px solid ${azure}` : '2px solid transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: รายการ Memo */}
        {activeTab === 'memos' && (
          <>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: ink }} />
                <input
                  type="text"
                  placeholder="ค้นหา Memo..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2"
                  style={{ border: `1px solid ${border}`, color: ink }}
                />
              </div>
              <Link
                to="/donation/create"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: azure }}
              >
                <Gift className="w-4 h-4" />
                สร้าง Donation Memo
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ backgroundColor: '#F8FAFC' }}>
                      {['เลข Memo', 'โครงการ', 'วันที่ขอ', 'ผู้ขอ', 'วัตถุประสงค์', 'ต้นทุนรวม (฿)', 'สถานะ', 'จัดการ'].map((h) => (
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
                    {filteredMemos.map((m) => (
                      <tr
                        key={m.id}
                        className="transition-colors hover:bg-slate-50"
                        style={{ borderBottom: `1px solid ${border}` }}
                      >
                        <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>{m.id}</td>
                        <td className="px-4 py-3 font-medium" style={{ color: navy }}>{m.project}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{m.requestDate}</td>
                        <td className="px-4 py-3 text-xs" style={{ color: ink }}>{m.requester}</td>
                        <td className="px-4 py-3 text-xs" style={{ color: ink }}>{m.purpose}</td>
                        <td className="px-4 py-3 text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                          ฿{fmt(m.totalCost)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: memoStatusColors[m.status].bg, color: memoStatusColors[m.status].text }}
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            to={`/donation/${m.id}`}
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
              {filteredMemos.length === 0 && (
                <div className="py-12 text-center text-sm" style={{ color: ink }}>
                  ไม่พบ Memo ที่ตรงกับเงื่อนไข
                </div>
              )}
            </div>
          </>
        )}

        {/* Tab 2: อนุมัติ Memo */}
        {activeTab === 'approval' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC' }}>
                    {['เลข Memo', 'โครงการ', 'ต้นทุนรวม (฿)', 'ผู้ขอ', 'วันที่ส่ง', 'ดำเนินการ'].map((h) => (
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
                  {approvalMemos.map((m) => (
                    <tr
                      key={m.id}
                      className="transition-colors hover:bg-slate-50"
                      style={{ borderBottom: `1px solid ${border}` }}
                    >
                      <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>{m.id}</td>
                      <td className="px-4 py-3 font-medium" style={{ color: navy }}>{m.project}</td>
                      <td className="px-4 py-3 text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                        ฿{fmt(m.totalCost)}
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: ink }}>{m.requester}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{m.submitDate}</td>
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

        {/* Tab 3: สรุปของแถม/บริจาค */}
        {activeTab === 'summary' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC' }}>
                    {['โครงการ', 'ของแถม (package)', 'บริจาคเพิ่ม', 'ต้นทุนรวม (฿)', 'สถานะส่งมอบ'].map((h) => (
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
                  {summaryRows.map((r, idx) => {
                    const sc = deliveryStatusColor(r.deliveryStatus);
                    return (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-slate-50"
                        style={{ borderBottom: `1px solid ${border}` }}
                      >
                        <td className="px-4 py-3 font-medium" style={{ color: navy }}>{r.project}</td>
                        <td className="px-4 py-3 text-xs" style={{ color: ink }}>{r.giftPackage}</td>
                        <td className="px-4 py-3 text-xs" style={{ color: ink }}>{r.additionalDonation}</td>
                        <td className="px-4 py-3 text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                          ฿{fmt(r.totalCost)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: sc.bg, color: sc.text }}
                          >
                            {r.deliveryStatus}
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

        {/* Tab 4: ติดตามการส่งมอบ */}
        {activeTab === 'delivery' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ border: `1px solid ${border}` }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC' }}>
                    {['Memo', 'รายการ', 'จำนวน', 'ต้นทุน (฿)', 'ต้องเข้าไซต์', 'ต้องมีใบส่งมอบ', 'วันส่งมอบ', 'สถานะ'].map((h) => (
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
                  {deliveryRows.map((r, idx) => {
                    const needsDeliveryNote = r.onsiteRequired || r.expenseRequired;
                    const sc = deliveryStatusColor(r.status);
                    return (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-slate-50"
                        style={{ borderBottom: `1px solid ${border}` }}
                      >
                        <td className="px-4 py-3 font-mono text-xs" style={{ color: azure }}>{r.memo}</td>
                        <td className="px-4 py-3 font-medium" style={{ color: navy }}>{r.item}</td>
                        <td className="px-4 py-3 text-center" style={{ color: ink }}>{r.quantity}</td>
                        <td className="px-4 py-3 text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                          ฿{fmt(r.cost)}
                        </td>
                        <td className="px-4 py-3 text-center text-xs" style={{ color: r.onsiteRequired ? warning : ink }}>
                          {r.onsiteRequired ? 'ใช่' : 'ไม่'}
                        </td>
                        <td className="px-4 py-3">
                          {needsDeliveryNote ? (
                            <span
                              className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                              style={{ backgroundColor: '#FFFBEB', color: warning }}
                            >
                              จำเป็น
                            </span>
                          ) : (
                            <span className="text-xs" style={{ color: ink }}>-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: ink }}>{r.deliveryDate}</td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: sc.bg, color: sc.text }}
                          >
                            {r.status}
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
      </div>
    </div>
  );
}
