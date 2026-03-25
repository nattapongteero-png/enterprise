import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Send,
  AlertCircle,
  X,
} from 'lucide-react';

type VisitType = 'INSTALL' | 'REVISIT' | 'EMERGENCY' | 'SUPPORT';
type MemberLevel = 'Manager' | 'PM' | 'Lead' | 'Staff';
type ServiceCaseType = 'INCIDENT_BUG' | 'INCIDENT_CONFIG' | 'SERVICE_REQUEST' | 'CHANGE_REQUEST';

interface Product {
  id: string;
  name: string;
  selected: boolean;
  serviceCaseType: ServiceCaseType | '';
}

interface TeamMember {
  id: string;
  name: string;
  level: MemberLevel;
  hours: number;
  manday: number;
}

interface MandayAllocation {
  memberId: string;
  allocations: Record<string, number>; // productId -> percentage
}

interface ExpenseItem {
  id: string;
  category: string;
  amount: number;
  description: string;
}

const projectOptions = [
  'โครงการ Smart City กรุงเทพ',
  'ระบบ ERP กรมบัญชีกลาง',
  'โครงการ Digital ID',
  'ระบบจัดการเอกสาร MOC',
  'ระบบ HR ภาครัฐ',
];

const userOptions = [
  'สมชาย วงศ์สวัสดิ์',
  'สุดา แก้วมณี',
  'ประยุทธ์ จันทร์แจ่ม',
  'วิชัย ศรีสุข',
  'นภาพร เจริญดี',
  'ธนากร พัฒนกุล',
];

const serviceCaseOptions: { value: ServiceCaseType; label: string }[] = [
  { value: 'INCIDENT_BUG', label: 'Incident - Bug' },
  { value: 'INCIDENT_CONFIG', label: 'Incident - Config' },
  { value: 'SERVICE_REQUEST', label: 'Service Request' },
  { value: 'CHANGE_REQUEST', label: 'Change Request' },
];

const expenseCategories = ['ค่าเดินทาง', 'ค่าที่พัก', 'ค่าอาหาร', 'ค่าอุปกรณ์', 'อื่นๆ'];

const initialProducts: Product[] = [
  { id: 'P1', name: 'ระบบจัดการเอกสาร (DMS)', selected: false, serviceCaseType: '' },
  { id: 'P2', name: 'ระบบบริหารทรัพยากร (ERP)', selected: false, serviceCaseType: '' },
  { id: 'P3', name: 'ระบบ Single Sign-On (SSO)', selected: false, serviceCaseType: '' },
  { id: 'P4', name: 'ระบบ API Gateway', selected: false, serviceCaseType: '' },
  { id: 'P5', name: 'ระบบ Monitoring & Alert', selected: false, serviceCaseType: '' },
];

export default function SiteVisitCreatePage() {
  const [project, setProject] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitType, setVisitType] = useState<VisitType | ''>('');
  const [location, setLocation] = useState('');
  const [summary, setSummary] = useState('');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: 'TM1', name: 'สมชาย วงศ์สวัสดิ์', level: 'Lead', hours: 8, manday: 1.0 },
    { id: 'TM2', name: 'สุดา แก้วมณี', level: 'Staff', hours: 8, manday: 1.0 },
  ]);
  const [allocations, setAllocations] = useState<MandayAllocation[]>([
    { memberId: 'TM1', allocations: { P1: 60, P2: 40 } },
    { memberId: 'TM2', allocations: { P1: 50, P2: 50 } },
  ]);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: 'E1', category: 'ค่าเดินทาง', amount: 2500, description: 'ค่ารถตู้ไป-กลับ' },
  ]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showValidation, setShowValidation] = useState(false);

  // New member form state
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberLevel, setNewMemberLevel] = useState<MemberLevel>('Staff');
  const [newMemberHours, setNewMemberHours] = useState<number>(8);

  const selectedProducts = products.filter((p) => p.selected);

  const toggleProduct = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, selected: !p.selected } : p))
    );
  };

  const updateProductServiceCase = (productId: string, value: ServiceCaseType | '') => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, serviceCaseType: value } : p))
    );
  };

  const addTeamMember = () => {
    if (!newMemberName) return;
    const newId = `TM${Date.now()}`;
    const manday = parseFloat((newMemberHours / 8).toFixed(2));
    setTeamMembers((prev) => [
      ...prev,
      { id: newId, name: newMemberName, level: newMemberLevel, hours: newMemberHours, manday },
    ]);
    setAllocations((prev) => [...prev, { memberId: newId, allocations: {} }]);
    setNewMemberName('');
    setNewMemberLevel('Staff');
    setNewMemberHours(8);
  };

  const removeMember = (memberId: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== memberId));
    setAllocations((prev) => prev.filter((a) => a.memberId !== memberId));
  };

  const updateAllocation = (memberId: string, productId: string, value: number) => {
    setAllocations((prev) =>
      prev.map((a) =>
        a.memberId === memberId
          ? { ...a, allocations: { ...a.allocations, [productId]: value } }
          : a
      )
    );
  };

  const getMemberAllocationTotal = (memberId: string): number => {
    const alloc = allocations.find((a) => a.memberId === memberId);
    if (!alloc) return 0;
    return Object.values(alloc.allocations).reduce((sum, v) => sum + (v || 0), 0);
  };

  const addExpense = () => {
    setExpenses((prev) => [
      ...prev,
      { id: `E${Date.now()}`, category: 'ค่าเดินทาง', amount: 0, description: '' },
    ]);
  };

  const removeExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const updateExpense = (id: string, field: keyof ExpenseItem, value: string | number) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!project) newErrors.project = 'กรุณาเลือกโครงการ';
    if (!visitDate) newErrors.visitDate = 'กรุณาระบุวันที่เข้าไซต์';
    if (!visitType) newErrors.visitType = 'กรุณาเลือกประเภท Visit';
    if (!location) newErrors.location = 'กรุณาระบุสถานที่';
    if (!summary) newErrors.summary = 'กรุณากรอกสรุปการดำเนินงาน';
    if (selectedProducts.length === 0) newErrors.products = 'กรุณาเลือกผลิตภัณฑ์อย่างน้อย 1 รายการ';
    if (teamMembers.length === 0) newErrors.team = 'กรุณาเพิ่มสมาชิกทีมอย่างน้อย 1 คน';

    // Validate allocations
    teamMembers.forEach((m) => {
      const total = getMemberAllocationTotal(m.id);
      if (selectedProducts.length > 0 && total !== 100) {
        newErrors[`alloc_${m.id}`] = `Allocation รวมต้อง = 100%`;
      }
    });

    setErrors(newErrors);
    setShowValidation(true);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      alert('ส่งอนุมัติเรียบร้อย');
    }
  };

  const handleSaveDraft = () => {
    alert('บันทึกฉบับร่างเรียบร้อย');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#334155]" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#1E293B]">สร้าง Site Visit</h1>
            <p className="text-sm text-[#334155] mt-0.5">กรอกข้อมูลการเข้าไซต์ใหม่</p>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4">ข้อมูลทั่วไป</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* โครงการ */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">โครงการ</label>
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white ${
                  showValidation && errors.project ? 'border-[#BE123C]' : 'border-[#E2E8F0]'
                }`}
              >
                <option value="">-- เลือกโครงการ --</option>
                {projectOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {showValidation && errors.project && (
                <p className="text-xs text-[#BE123C] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.project}
                </p>
              )}
            </div>

            {/* วันที่เข้าไซต์ */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">วันที่เข้าไซต์</label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                  showValidation && errors.visitDate ? 'border-[#BE123C]' : 'border-[#E2E8F0]'
                }`}
              />
              {showValidation && errors.visitDate && (
                <p className="text-xs text-[#BE123C] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.visitDate}
                </p>
              )}
            </div>

            {/* ประเภท Visit */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">ประเภท Visit</label>
              <select
                value={visitType}
                onChange={(e) => setVisitType(e.target.value as VisitType)}
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white ${
                  showValidation && errors.visitType ? 'border-[#BE123C]' : 'border-[#E2E8F0]'
                }`}
              >
                <option value="">-- เลือกประเภท --</option>
                <option value="INSTALL">Install</option>
                <option value="REVISIT">Revisit</option>
                <option value="EMERGENCY">Emergency</option>
                <option value="SUPPORT">Support</option>
              </select>
              {showValidation && errors.visitType && (
                <p className="text-xs text-[#BE123C] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.visitType}
                </p>
              )}
            </div>

            {/* สถานที่ */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">สถานที่</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="เช่น อาคาร A ชั้น 3"
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                  showValidation && errors.location ? 'border-[#BE123C]' : 'border-[#E2E8F0]'
                }`}
              />
              {showValidation && errors.location && (
                <p className="text-xs text-[#BE123C] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.location}
                </p>
              )}
            </div>

            {/* สรุปการดำเนินงาน */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#334155] mb-1">สรุปการดำเนินงาน</label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={3}
                placeholder="อธิบายรายละเอียดการดำเนินงาน..."
                className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] resize-none ${
                  showValidation && errors.summary ? 'border-[#BE123C]' : 'border-[#E2E8F0]'
                }`}
              />
              {showValidation && errors.summary && (
                <p className="text-xs text-[#BE123C] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.summary}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4">ผลิตภัณฑ์ที่เกี่ยวข้อง</h2>
          {showValidation && errors.products && (
            <p className="text-xs text-[#BE123C] mb-3 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.products}
            </p>
          )}
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 rounded-lg border transition-colors ${
                  product.selected
                    ? 'border-[#0284C7] bg-sky-50/50'
                    : 'border-[#E2E8F0] bg-gray-50'
                }`}
              >
                <label className="flex items-center gap-2 cursor-pointer min-w-[250px]">
                  <input
                    type="checkbox"
                    checked={product.selected}
                    onChange={() => toggleProduct(product.id)}
                    className="w-4 h-4 text-[#0284C7] rounded border-gray-300 focus:ring-[#0284C7]"
                  />
                  <span className="text-sm text-[#1E293B] font-medium">{product.name}</span>
                </label>
                {product.selected && (
                  <select
                    value={product.serviceCaseType}
                    onChange={(e) =>
                      updateProductServiceCase(product.id, e.target.value as ServiceCaseType)
                    }
                    className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white"
                  >
                    <option value="">-- เลือก Service Case --</option>
                    {serviceCaseOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B] mb-4">ทีมเข้าไซต์</h2>
          {showValidation && errors.team && (
            <p className="text-xs text-[#BE123C] mb-3 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.team}
            </p>
          )}

          {/* Existing Members Table */}
          {teamMembers.length > 0 && (
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                    <th className="text-left px-4 py-2.5 font-medium text-[#334155]">ชื่อ</th>
                    <th className="text-left px-4 py-2.5 font-medium text-[#334155]">ระดับ</th>
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">ชั่วโมงทำงาน</th>
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">Manday</th>
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {teamMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-[#1E293B] font-medium">{member.name}</td>
                      <td className="px-4 py-2.5 text-[#334155]">{member.level}</td>
                      <td className="px-4 py-2.5 text-center text-[#334155]">{member.hours}</td>
                      <td className="px-4 py-2.5 text-center font-medium text-[#1E293B]">
                        {member.manday.toFixed(2)}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <button
                          onClick={() => removeMember(member.id)}
                          className="p-1 text-[#BE123C] hover:bg-rose-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Add Member Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 p-4 bg-slate-50 rounded-lg border border-dashed border-[#E2E8F0]">
            <div className="flex-1">
              <label className="block text-xs font-medium text-[#334155] mb-1">ชื่อ</label>
              <select
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white"
              >
                <option value="">-- เลือกสมาชิก --</option>
                {userOptions.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <div className="w-full sm:w-32">
              <label className="block text-xs font-medium text-[#334155] mb-1">ระดับ</label>
              <select
                value={newMemberLevel}
                onChange={(e) => setNewMemberLevel(e.target.value as MemberLevel)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white"
              >
                <option value="Manager">Manager</option>
                <option value="PM">PM</option>
                <option value="Lead">Lead</option>
                <option value="Staff">Staff</option>
              </select>
            </div>
            <div className="w-full sm:w-32">
              <label className="block text-xs font-medium text-[#334155] mb-1">ชั่วโมงทำงาน</label>
              <input
                type="number"
                value={newMemberHours}
                onChange={(e) => setNewMemberHours(Number(e.target.value))}
                min={1}
                max={24}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>
            <div className="w-full sm:w-24 text-center">
              <label className="block text-xs font-medium text-[#334155] mb-1">Manday</label>
              <p className="py-2 text-sm font-medium text-[#1E293B]">
                {(newMemberHours / 8).toFixed(2)}
              </p>
            </div>
            <button
              onClick={addTeamMember}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#0284C7] text-white text-sm font-medium rounded-lg hover:bg-sky-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              บันทึก
            </button>
          </div>
        </div>

        {/* Manday Allocation Section */}
        {selectedProducts.length > 0 && teamMembers.length > 0 && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
            <h2 className="text-lg font-semibold text-[#1E293B] mb-4">
              จัดสรร Manday ตามผลิตภัณฑ์
            </h2>
            <p className="text-xs text-[#334155] mb-4">
              กรอกเปอร์เซ็นต์การจัดสรร Manday ของแต่ละคนต่อผลิตภัณฑ์ รวมแต่ละแถวต้องเท่ากับ 100%
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                    <th className="text-left px-4 py-2.5 font-medium text-[#334155]">สมาชิก</th>
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">Manday</th>
                    {selectedProducts.map((p) => (
                      <th key={p.id} className="text-center px-4 py-2.5 font-medium text-[#334155]">
                        {p.name}
                      </th>
                    ))}
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">รวม %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {teamMembers.map((member) => {
                    const total = getMemberAllocationTotal(member.id);
                    const isValid = total === 100;
                    const memberAlloc = allocations.find((a) => a.memberId === member.id);
                    return (
                      <tr
                        key={member.id}
                        className={`${
                          showValidation && !isValid ? 'bg-rose-50' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-4 py-2.5 text-[#1E293B] font-medium">{member.name}</td>
                        <td className="px-4 py-2.5 text-center text-[#334155]">
                          {member.manday.toFixed(2)}
                        </td>
                        {selectedProducts.map((p) => (
                          <td key={p.id} className="px-4 py-2.5 text-center">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={memberAlloc?.allocations[p.id] || 0}
                              onChange={(e) =>
                                updateAllocation(member.id, p.id, Number(e.target.value))
                              }
                              className={`w-20 px-2 py-1.5 text-sm text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                                showValidation && !isValid
                                  ? 'border-[#BE123C] border-2'
                                  : 'border-[#E2E8F0]'
                              }`}
                            />
                          </td>
                        ))}
                        <td className="px-4 py-2.5 text-center">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              isValid
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-red-100 text-[#BE123C]'
                            }`}
                          >
                            {total}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {showValidation &&
              teamMembers.some((m) => errors[`alloc_${m.id}`]) && (
                <div className="mt-3 p-3 bg-rose-50 border-2 border-[#BE123C] rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#BE123C] flex-shrink-0" />
                  <p className="text-sm text-[#BE123C] font-medium">
                    Allocation รวมต้อง = 100%
                  </p>
                </div>
              )}
          </div>
        )}

        {/* Expenses Section */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1E293B]">ค่าใช้จ่าย</h2>
            <button
              onClick={addExpense}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-[#0284C7] border border-[#0284C7] rounded-lg hover:bg-sky-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              เพิ่มรายการ
            </button>
          </div>
          {expenses.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0]">
                    <th className="text-left px-4 py-2.5 font-medium text-[#334155]">หมวดหมู่</th>
                    <th className="text-right px-4 py-2.5 font-medium text-[#334155]">จำนวนเงิน (บาท)</th>
                    <th className="text-left px-4 py-2.5 font-medium text-[#334155]">รายละเอียด</th>
                    <th className="text-center px-4 py-2.5 font-medium text-[#334155]">ลบ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2.5">
                        <select
                          value={exp.category}
                          onChange={(e) => updateExpense(exp.id, 'category', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7] bg-white"
                        >
                          {expenseCategories.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          type="number"
                          value={exp.amount}
                          onChange={(e) => updateExpense(exp.id, 'amount', Number(e.target.value))}
                          className="w-full px-2 py-1.5 text-sm text-right border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                        />
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          type="text"
                          value={exp.description}
                          onChange={(e) => updateExpense(exp.id, 'description', e.target.value)}
                          placeholder="รายละเอียดเพิ่มเติม..."
                          className="w-full px-2 py-1.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                        />
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <button
                          onClick={() => removeExpense(exp.id)}
                          className="p-1 text-[#BE123C] hover:bg-rose-50 rounded transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t border-[#E2E8F0]">
                    <td className="px-4 py-2.5 font-medium text-[#1E293B]">รวมทั้งหมด</td>
                    <td className="px-4 py-2.5 text-right font-bold text-[#1E293B]">
                      {expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()} บาท
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <p className="text-center text-gray-400 py-8 text-sm">ยังไม่มีรายการค่าใช้จ่าย</p>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pb-8">
          <button className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-[#334155] border border-[#E2E8F0] rounded-lg hover:bg-gray-50 transition-colors">
            ยกเลิก
          </button>
          <button
            onClick={handleSaveDraft}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-[#1E293B] bg-gray-100 border border-[#E2E8F0] rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Save className="w-4 h-4" />
            บันทึกฉบับร่าง
          </button>
          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0284C7] rounded-lg hover:bg-sky-700 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
            ส่งอนุมัติ
          </button>
        </div>
      </div>
    </div>
  );
}
