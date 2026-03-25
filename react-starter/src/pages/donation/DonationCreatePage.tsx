import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Info,
  Save,
  Send,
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
interface DonationItem {
  id: number;
  product: string;
  catalogItem: string;
  quantity: number;
  unit: string;
  unitCost: number;
  onsiteRequired: boolean;
  expenseRequired: boolean;
  deliveryRequired: boolean;
}

/* ── mock options ── */
const projectOptions = [
  { value: 'prj-001', label: 'ระบบ HIS รพ.กรุงเทพ' },
  { value: 'prj-002', label: 'ระบบ RIS รพ.รามาธิบดี' },
  { value: 'prj-003', label: 'ระบบ Pharmacy รพ.จุฬาฯ' },
  { value: 'prj-004', label: 'ระบบ LIS รพ.ศิริราช' },
];

const productOptions = [
  { value: '', label: '-- ไม่ระบุ --' },
  { value: 'his-core', label: 'HIS Core' },
  { value: 'ris-module', label: 'RIS Module' },
  { value: 'pharma-suite', label: 'Pharmacy Suite' },
  { value: 'lis-core', label: 'LIS Core' },
];

const catalogItems = [
  { value: 'workstation', label: 'Workstation', unit: 'เครื่อง', unitCost: 45000 },
  { value: 'printer', label: 'Printer', unit: 'เครื่อง', unitCost: 28000 },
  { value: 'monitor', label: 'Monitor 24"', unit: 'จอ', unitCost: 12000 },
  { value: 'scanner', label: 'Scanner', unit: 'เครื่อง', unitCost: 18000 },
  { value: 'ups', label: 'UPS 1000VA', unit: 'เครื่อง', unitCost: 8500 },
  { value: 'tablet', label: 'Tablet', unit: 'เครื่อง', unitCost: 15000 },
  { value: 'license', label: 'License Add-on', unit: 'สิทธิ์', unitCost: 35000 },
  { value: 'cable', label: 'สาย LAN Cat6', unit: 'เมตร', unitCost: 25 },
];

/* ── helpers ── */
const fmt = (n: number) =>
  new Intl.NumberFormat('th-TH', { minimumFractionDigits: 0 }).format(n);

let nextId = 1;
const createEmptyItem = (): DonationItem => ({
  id: nextId++,
  product: '',
  catalogItem: '',
  quantity: 1,
  unit: '',
  unitCost: 0,
  onsiteRequired: false,
  expenseRequired: false,
  deliveryRequired: false,
});

/* ── component ── */
export default function DonationCreatePage() {
  const [project, setProject] = useState('');
  const [purpose, setPurpose] = useState('');
  const [justification, setJustification] = useState('');
  const [items, setItems] = useState<DonationItem[]>([createEmptyItem()]);

  const updateItem = (id: number, updates: Partial<DonationItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const handleCatalogChange = (id: number, catalogValue: string) => {
    const found = catalogItems.find((c) => c.value === catalogValue);
    if (found) {
      updateItem(id, { catalogItem: catalogValue, unit: found.unit, unitCost: found.unitCost });
    } else {
      updateItem(id, { catalogItem: '', unit: '', unitCost: 0 });
    }
  };

  const addItem = () => setItems((prev) => [...prev, createEmptyItem()]);

  const removeItem = (id: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const totalCost = items.reduce((sum, i) => sum + i.quantity * i.unitCost, 0);
  const hasOnsiteOrExpense = items.some((i) => i.onsiteRequired || i.expenseRequired);

  const labelClass = 'block text-sm font-medium mb-1.5';
  const inputClass = 'w-full px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Back link */}
        <Link
          to="/donation"
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 hover:opacity-80"
          style={{ color: azure }}
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปรายการ Donation
        </Link>

        {/* Header */}
        <h1 className="text-2xl font-bold mb-8" style={{ color: navy }}>
          สร้าง Donation Memo
        </h1>

        {/* Basic Info Form */}
        <div className="bg-white rounded-xl p-6 mb-6" style={{ border: `1px solid ${border}` }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* โครงการ */}
            <div>
              <label className={labelClass} style={{ color: ink }}>โครงการ</label>
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff' }}
              >
                <option value="">-- เลือกโครงการ --</option>
                {projectOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* วัตถุประสงค์ */}
            <div>
              <label className={labelClass} style={{ color: ink }}>วัตถุประสงค์</label>
              <input
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="ระบุวัตถุประสงค์..."
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink }}
              />
            </div>
          </div>

          {/* เหตุผล */}
          <div className="mt-6">
            <label className={labelClass} style={{ color: ink }}>เหตุผล / Justification</label>
            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              rows={3}
              placeholder="ระบุเหตุผลประกอบการขอ Donation..."
              className={`${inputClass} resize-none`}
              style={{ border: `1px solid ${border}`, color: ink }}
            />
          </div>
        </div>

        {/* รายการบริจาค */}
        <div className="bg-white rounded-xl p-6 mb-6" style={{ border: `1px solid ${border}` }}>
          <h2 className="text-base font-semibold mb-4" style={{ color: navy }}>
            รายการบริจาค
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC' }}>
                  {['ผลิตภัณฑ์', 'รายการ', 'จำนวน', 'หน่วย', 'ต้นทุน/หน่วย', 'ต้นทุนรวม', 'ต้องส่งมอบ', 'เข้าไซต์', 'มีค่าใช้จ่าย', ''].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-2.5 text-left font-semibold whitespace-nowrap text-xs"
                      style={{ color: ink, borderBottom: `1px solid ${border}` }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} style={{ borderBottom: `1px solid ${border}` }}>
                    {/* ผลิตภัณฑ์ */}
                    <td className="px-3 py-2.5">
                      <select
                        value={item.product}
                        onChange={(e) => updateItem(item.id, { product: e.target.value })}
                        className="w-full px-2 py-1.5 rounded text-xs focus:outline-none focus:ring-1"
                        style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff', minWidth: 120 }}
                      >
                        {productOptions.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </td>
                    {/* รายการ */}
                    <td className="px-3 py-2.5">
                      <select
                        value={item.catalogItem}
                        onChange={(e) => handleCatalogChange(item.id, e.target.value)}
                        className="w-full px-2 py-1.5 rounded text-xs focus:outline-none focus:ring-1"
                        style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff', minWidth: 140 }}
                      >
                        <option value="">-- เลือกรายการ --</option>
                        {catalogItems.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </td>
                    {/* จำนวน */}
                    <td className="px-3 py-2.5">
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, { quantity: Math.max(1, parseInt(e.target.value) || 1) })}
                        className="w-16 px-2 py-1.5 rounded text-xs text-center focus:outline-none focus:ring-1"
                        style={{ border: `1px solid ${border}`, color: ink }}
                      />
                    </td>
                    {/* หน่วย */}
                    <td className="px-3 py-2.5 text-xs" style={{ color: '#94A3B8' }}>
                      {item.unit || '-'}
                    </td>
                    {/* ต้นทุน/หน่วย */}
                    <td className="px-3 py-2.5 text-xs text-right whitespace-nowrap" style={{ color: '#94A3B8' }}>
                      {item.unitCost > 0 ? `฿${fmt(item.unitCost)}` : '-'}
                    </td>
                    {/* ต้นทุนรวม */}
                    <td className="px-3 py-2.5 text-xs text-right font-medium whitespace-nowrap" style={{ color: navy }}>
                      {item.unitCost > 0 ? `฿${fmt(item.quantity * item.unitCost)}` : '-'}
                    </td>
                    {/* ต้องส่งมอบ */}
                    <td className="px-3 py-2.5 text-center">
                      <input
                        type="checkbox"
                        checked={item.deliveryRequired}
                        onChange={(e) => updateItem(item.id, { deliveryRequired: e.target.checked })}
                        className="w-4 h-4 rounded cursor-pointer"
                        style={{ accentColor: azure }}
                      />
                    </td>
                    {/* เข้าไซต์ */}
                    <td className="px-3 py-2.5 text-center">
                      <input
                        type="checkbox"
                        checked={item.onsiteRequired}
                        onChange={(e) => updateItem(item.id, { onsiteRequired: e.target.checked })}
                        className="w-4 h-4 rounded cursor-pointer"
                        style={{ accentColor: warning }}
                      />
                    </td>
                    {/* มีค่าใช้จ่าย */}
                    <td className="px-3 py-2.5 text-center">
                      <input
                        type="checkbox"
                        checked={item.expenseRequired}
                        onChange={(e) => updateItem(item.id, { expenseRequired: e.target.checked })}
                        className="w-4 h-4 rounded cursor-pointer"
                        style={{ accentColor: govRed }}
                      />
                    </td>
                    {/* Remove */}
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 rounded hover:bg-red-50 transition-colors disabled:opacity-30"
                        disabled={items.length <= 1}
                      >
                        <Trash2 className="w-4 h-4" style={{ color: govRed }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* Total row */}
              <tfoot>
                <tr style={{ backgroundColor: '#F8FAFC' }}>
                  <td
                    colSpan={5}
                    className="px-3 py-3 text-right text-sm font-semibold"
                    style={{ color: ink, borderTop: `2px solid ${border}` }}
                  >
                    ต้นทุนรวมทั้งหมด
                  </td>
                  <td
                    className="px-3 py-3 text-right text-sm font-bold whitespace-nowrap"
                    style={{ color: navy, borderTop: `2px solid ${border}` }}
                  >
                    ฿{fmt(totalCost)}
                  </td>
                  <td colSpan={4} style={{ borderTop: `2px solid ${border}` }} />
                </tr>
              </tfoot>
            </table>
          </div>

          <button
            onClick={addItem}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:opacity-90"
            style={{ backgroundColor: `${azure}14`, color: azure }}
          >
            <Plus className="w-4 h-4" />
            เพิ่มรายการ
          </button>
        </div>

        {/* Condition info box */}
        {hasOnsiteOrExpense && (
          <div
            className="flex items-start gap-3 px-4 py-3 rounded-lg mb-6"
            style={{ backgroundColor: '#EFF6FF', border: `1px solid ${azure}33` }}
          >
            <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: azure }} />
            <span className="text-sm" style={{ color: ink }}>
              รายการที่ต้องเข้าไซต์/มีค่าใช้จ่าย จะต้องมีใบส่งมอบแยกก่อนจึงจะปิด Memo ได้
            </span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3">
          <Link
            to="/donation"
            className="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
            style={{ color: ink, border: `1px solid ${border}` }}
          >
            ยกเลิก
          </Link>
          <button
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:opacity-90"
            style={{ backgroundColor: '#F1F5F9', color: ink }}
          >
            <Save className="w-4 h-4" />
            บันทึกฉบับร่าง
          </button>
          <button
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: azure }}
          >
            <Send className="w-4 h-4" />
            ส่งอนุมัติ (ผู้บริหารสูงสุด)
          </button>
        </div>
      </div>
    </div>
  );
}
