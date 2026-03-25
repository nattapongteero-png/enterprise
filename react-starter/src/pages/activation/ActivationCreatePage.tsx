import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Circle,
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

/* ── types ── */
type RequestType = 'Trial' | 'GoLive' | 'Extend' | 'Feature Enable' | '';

interface WorkflowStep {
  label: string;
  status: 'pending' | 'current' | 'completed';
}

/* ── mock options ── */
const projectOptions = [
  { value: 'prj-001', label: 'ระบบ HIS รพ.กรุงเทพ' },
  { value: 'prj-002', label: 'ระบบ RIS รพ.รามาธิบดี' },
  { value: 'prj-003', label: 'ระบบ Pharmacy รพ.จุฬาฯ' },
  { value: 'prj-004', label: 'ระบบ LIS รพ.ศิริราช' },
];

const productsByProject: Record<string, { value: string; label: string }[]> = {
  'prj-001': [
    { value: 'his-core', label: 'HIS Core' },
    { value: 'his-opd', label: 'HIS OPD Module' },
  ],
  'prj-002': [
    { value: 'ris-module', label: 'RIS Module' },
    { value: 'ris-viewer', label: 'RIS Viewer' },
  ],
  'prj-003': [
    { value: 'pharma-suite', label: 'Pharmacy Suite' },
  ],
  'prj-004': [
    { value: 'lis-core', label: 'LIS Core' },
    { value: 'lis-micro', label: 'LIS Microbiology' },
  ],
};

/* Products that have workflow templates */
const productsWithTemplate = new Set(['his-core', 'his-opd', 'ris-module', 'pharma-suite', 'lis-core']);

const workflowSteps: WorkflowStep[] = [
  { label: 'PM Review', status: 'current' },
  { label: 'Marketing Approve', status: 'pending' },
  { label: 'Executive Approve', status: 'pending' },
];

/* ── component ── */
export default function ActivationCreatePage() {
  const [project, setProject] = useState('');
  const [product, setProduct] = useState('');
  const [requestType, setRequestType] = useState<RequestType>('');
  const [scope, setScope] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [justification, setJustification] = useState('');

  const availableProducts = project ? (productsByProject[project] || []) : [];
  const hasTemplate = product ? productsWithTemplate.has(product) : true; // true when nothing selected yet

  const labelClass = 'block text-sm font-medium mb-1.5';
  const inputClass = 'w-full px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Back link */}
        <Link
          to="/activation"
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 hover:opacity-80"
          style={{ color: azure }}
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปรายการ Activation
        </Link>

        {/* Header */}
        <h1 className="text-2xl font-bold mb-8" style={{ color: navy }}>
          สร้างคำขอ Activation
        </h1>

        {/* Form */}
        <div className="bg-white rounded-xl p-6 mb-6" style={{ border: `1px solid ${border}` }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* โครงการ */}
            <div>
              <label className={labelClass} style={{ color: ink }}>โครงการ</label>
              <select
                value={project}
                onChange={(e) => { setProject(e.target.value); setProduct(''); }}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff' }}
              >
                <option value="">-- เลือกโครงการ --</option>
                {projectOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* ผลิตภัณฑ์ */}
            <div>
              <label className={labelClass} style={{ color: ink }}>ผลิตภัณฑ์</label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff' }}
                disabled={!project}
              >
                <option value="">-- เลือกผลิตภัณฑ์ --</option>
                {availableProducts.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* ประเภทคำขอ */}
            <div>
              <label className={labelClass} style={{ color: ink }}>ประเภทคำขอ</label>
              <select
                value={requestType}
                onChange={(e) => setRequestType(e.target.value as RequestType)}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#fff' }}
              >
                <option value="">-- เลือกประเภท --</option>
                <option value="Trial">Trial</option>
                <option value="GoLive">GoLive</option>
                <option value="Extend">Extend</option>
                <option value="Feature Enable">Feature Enable</option>
              </select>
            </div>

            {/* วันที่เริ่มต้น */}
            <div>
              <label className={labelClass} style={{ color: ink }}>วันที่เริ่มต้น</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink }}
              />
            </div>

            {/* วันที่สิ้นสุด */}
            <div>
              <label className={labelClass} style={{ color: ink }}>วันที่สิ้นสุด</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${border}`, color: ink }}
              />
            </div>
          </div>

          {/* ขอบเขต */}
          <div className="mt-6">
            <label className={labelClass} style={{ color: ink }}>ขอบเขต</label>
            <textarea
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              rows={3}
              placeholder="ระบุขอบเขตการใช้งาน..."
              className={`${inputClass} resize-none`}
              style={{ border: `1px solid ${border}`, color: ink }}
            />
          </div>

          {/* เหตุผล/Justification */}
          <div className="mt-6">
            <label className={labelClass} style={{ color: ink }}>เหตุผล / Justification</label>
            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              rows={3}
              placeholder="ระบุเหตุผลในการขอ Activation..."
              className={`${inputClass} resize-none`}
              style={{ border: `1px solid ${border}`, color: ink }}
            />
          </div>
        </div>

        {/* Workflow Preview */}
        <div className="bg-white rounded-xl p-6 mb-6" style={{ border: `1px solid ${border}` }}>
          <h2 className="text-base font-semibold mb-4" style={{ color: navy }}>
            Workflow Preview
          </h2>

          {product && !hasTemplate ? (
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-lg"
              style={{ backgroundColor: '#FFF1F2', border: `1px solid ${govRed}33` }}
            >
              <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: govRed }} />
              <span className="text-sm font-medium" style={{ color: govRed }}>
                ไม่พบ Workflow Template สำหรับผลิตภัณฑ์นี้ ไม่สามารถส่งคำขอได้
              </span>
            </div>
          ) : (
            <div className="relative">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 mb-6 last:mb-0">
                  {/* Timeline connector */}
                  <div className="flex flex-col items-center">
                    {step.status === 'completed' ? (
                      <CheckCircle2 className="w-6 h-6" style={{ color: green }} />
                    ) : step.status === 'current' ? (
                      <div
                        className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                        style={{ borderColor: azure }}
                      >
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: azure }} />
                      </div>
                    ) : (
                      <Circle className="w-6 h-6" style={{ color: border }} />
                    )}
                    {idx < workflowSteps.length - 1 && (
                      <div className="w-0.5 h-8 mt-1" style={{ backgroundColor: border }} />
                    )}
                  </div>
                  {/* Step info */}
                  <div>
                    <p className="text-sm font-medium" style={{ color: step.status === 'pending' ? ink : navy }}>
                      Step {idx + 1}: {step.label}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>
                      {step.status === 'current' ? 'ขั้นตอนปัจจุบัน' : step.status === 'completed' ? 'เสร็จสิ้น' : 'รอดำเนินการ'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3">
          <Link
            to="/activation"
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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: azure }}
            disabled={product !== '' && !hasTemplate}
          >
            <Send className="w-4 h-4" />
            ส่งอนุมัติ
          </button>
        </div>
      </div>
    </div>
  );
}
