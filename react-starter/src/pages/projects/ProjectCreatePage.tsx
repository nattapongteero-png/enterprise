import { useState } from 'react';
import { Link } from 'react-router';
import { Check, ChevronRight, ArrowLeft } from 'lucide-react';

/* ── colour tokens ── */
const navy = '#1E293B';
const azure = '#0284C7';
const green = '#0D9488';
const ink = '#334155';
const border = '#E2E8F0';

/* ── step definitions ── */
const steps = [
  { number: 1, label: 'ข้อมูลทั่วไป' },
  { number: 2, label: 'ผลิตภัณฑ์' },
  { number: 3, label: 'ทีมงาน' },
  { number: 4, label: 'สัญญา' },
  { number: 5, label: 'ค้ำประกัน' },
];

/* ── mock customers ── */
const customers = [
  'รพ.กรุงเทพ',
  'รพ.รามาธิบดี',
  'รพ.จุฬาลงกรณ์',
  'รพ.ศิริราช',
  'รพ.บำรุงราษฎร์',
  'รพ.พญาไท',
  'รพ.ธรรมศาสตร์',
  'รพ.เจ้าพระยา',
];

const projectTypes = ['ติดตั้งใหม่', 'Revisit', 'เข้าไซต์ด่วน', 'อื่นๆ'];

/* ── field wrapper ── */
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium" style={{ color: navy }}>
        {label}
        {required && <span style={{ color: '#BE123C' }}> *</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  'w-full px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30';

/* ── component ── */
export default function ProjectCreatePage() {
  const [currentStep, setCurrentStep] = useState(1);

  const [form, setForm] = useState({
    projectCode: 'PRJ-2569-007',
    projectName: '',
    customer: '',
    projectType: '',
    contractNo: '',
    contractValue: '',
    vatRate: '7',
    startDate: '',
    endDate: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Back Link */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors hover:opacity-80"
          style={{ color: ink }}
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปหน้ารายการโครงการ
        </Link>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-8" style={{ color: navy }}>
          สร้างโครงการใหม่
        </h1>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, idx) => {
            const isCompleted = step.number < currentStep;
            const isCurrent = step.number === currentStep;
            const isFuture = step.number > currentStep;

            let circleColor = '#CBD5E1'; // gray
            let circleBg = '#F1F5F9';
            let textColor = '#94A3B8';

            if (isCompleted) {
              circleColor = green;
              circleBg = green;
              textColor = green;
            } else if (isCurrent) {
              circleColor = azure;
              circleBg = azure;
              textColor = azure;
            }

            return (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                    style={{
                      backgroundColor: isCompleted || isCurrent ? circleBg : '#F1F5F9',
                      color: isCompleted || isCurrent ? '#fff' : '#94A3B8',
                      border: isFuture ? `2px solid ${circleColor}` : 'none',
                    }}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.number}
                  </div>
                  <span className="text-xs font-medium whitespace-nowrap" style={{ color: textColor }}>
                    {step.label}
                  </span>
                </div>

                {idx < steps.length - 1 && (
                  <div
                    className="flex-1 h-0.5 mx-3 mt-[-18px]"
                    style={{
                      backgroundColor: step.number < currentStep ? green : border,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Form Card */}
        <div
          className="bg-white rounded-xl shadow-sm p-8"
          style={{ border: `1px solid ${border}` }}
        >
          {/* Step 1: ข้อมูลทั่วไป */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold mb-2" style={{ color: navy }}>
                ข้อมูลทั่วไป
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="รหัสโครงการ">
                  <input
                    type="text"
                    value={form.projectCode}
                    disabled
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink, backgroundColor: '#F8FAFC' }}
                  />
                  <span className="text-xs" style={{ color: '#94A3B8' }}>
                    รหัสสร้างอัตโนมัติ
                  </span>
                </Field>

                <Field label="ชื่อโครงการ" required>
                  <input
                    type="text"
                    placeholder="เช่น ระบบ HIS โรงพยาบาล..."
                    value={form.projectName}
                    onChange={(e) => handleChange('projectName', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>

                <Field label="ลูกค้า/โรงพยาบาล" required>
                  <select
                    value={form.customer}
                    onChange={(e) => handleChange('customer', e.target.value)}
                    className={`${inputClass} appearance-none cursor-pointer`}
                    style={{ border: `1px solid ${border}`, color: form.customer ? ink : '#94A3B8', backgroundColor: '#fff' }}
                  >
                    <option value="">-- เลือกลูกค้า --</option>
                    {customers.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="ประเภทโครงการ" required>
                  <select
                    value={form.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className={`${inputClass} appearance-none cursor-pointer`}
                    style={{ border: `1px solid ${border}`, color: form.projectType ? ink : '#94A3B8', backgroundColor: '#fff' }}
                  >
                    <option value="">-- เลือกประเภท --</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="เลขที่สัญญา" required>
                  <input
                    type="text"
                    placeholder="เช่น CT-2569-001"
                    value={form.contractNo}
                    onChange={(e) => handleChange('contractNo', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>

                <Field label="มูลค่าสัญญา (รวม VAT)" required>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={form.contractValue}
                    onChange={(e) => handleChange('contractValue', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>

                <Field label="อัตรา VAT%">
                  <input
                    type="number"
                    value={form.vatRate}
                    onChange={(e) => handleChange('vatRate', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>

                <div /> {/* spacer */}

                <Field label="วันเริ่มสัญญา" required>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => handleChange('startDate', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>

                <Field label="วันสิ้นสุดสัญญา" required>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => handleChange('endDate', e.target.value)}
                    className={inputClass}
                    style={{ border: `1px solid ${border}`, color: ink }}
                  />
                </Field>
              </div>
            </div>
          )}

          {/* Step 2: ผลิตภัณฑ์ */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-lg font-semibold mb-4" style={{ color: navy }}>
                ผลิตภัณฑ์
              </h2>
              <p className="text-sm" style={{ color: ink }}>
                เลือกผลิตภัณฑ์และแพ็กเกจสำหรับโครงการนี้ (ยังไม่มีข้อมูล — ขั้นตอนนี้จะเปิดใช้ในเวอร์ชันถัดไป)
              </p>
            </div>
          )}

          {/* Step 3: ทีมงาน */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-lg font-semibold mb-4" style={{ color: navy }}>
                ทีมงาน
              </h2>
              <p className="text-sm" style={{ color: ink }}>
                กำหนดทีมงานสำหรับแต่ละผลิตภัณฑ์ (ยังไม่มีข้อมูล — ขั้นตอนนี้จะเปิดใช้ในเวอร์ชันถัดไป)
              </p>
            </div>
          )}

          {/* Step 4: สัญญา */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-lg font-semibold mb-4" style={{ color: navy }}>
                สัญญา
              </h2>
              <p className="text-sm" style={{ color: ink }}>
                รายละเอียดสัญญาเพิ่มเติม (ยังไม่มีข้อมูล — ขั้นตอนนี้จะเปิดใช้ในเวอร์ชันถัดไป)
              </p>
            </div>
          )}

          {/* Step 5: ค้ำประกัน */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-lg font-semibold mb-4" style={{ color: navy }}>
                ค้ำประกัน
              </h2>
              <p className="text-sm" style={{ color: ink }}>
                ข้อมูลหนังสือค้ำประกัน (ยังไม่มีข้อมูล — ขั้นตอนนี้จะเปิดใช้ในเวอร์ชันถัดไป)
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: `1px solid ${border}` }}>
            <div>
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-slate-50"
                  style={{ border: `1px solid ${border}`, color: ink }}
                >
                  ย้อนกลับ
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/projects"
                className="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-slate-50"
                style={{ border: `1px solid ${border}`, color: ink }}
              >
                ยกเลิก
              </Link>

              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: azure }}
              >
                {currentStep === 5 ? 'บันทึกโครงการ' : 'ถัดไป'}
                {currentStep < 5 && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
