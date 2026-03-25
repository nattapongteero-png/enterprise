import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ───── colour tokens ───── */
const NAVY = "#1E293B";
const AZURE = "#0284C7";
const GREEN = "#0D9488";
const INK = "#334155";
const BORDER = "#E2E8F0";
const WARNING = "#F59E0B";
const GOV_RED = "#BE123C";

/* ───── mock projects ───── */
const projects = [
  "โครงการ รพ.พญาไท 2",
  "โครงการ รพ.กรุงเทพ",
  "โครงการ รพ.รามา",
  "โครงการ รพ.ศิริราช",
];

/* ───── mock product data ───── */
interface ProductCost {
  product: string;
  labor: number;
  travel: number;
  donation: number;
  total: number;
  marginPct: number;
}

const productData: ProductCost[] = [
  { product: "เครื่อง MRI 3T", labor: 320000, travel: 45000, donation: 80000, total: 445000, marginPct: 32.5 },
  { product: "เครื่อง CT 128 Slice", labor: 280000, travel: 38000, donation: 55000, total: 373000, marginPct: 28.1 },
  { product: "เครื่อง Ultrasound", labor: 150000, travel: 22000, donation: 30000, total: 202000, marginPct: 41.2 },
  { product: "เครื่อง X-Ray Digital", labor: 120000, travel: 18000, donation: 25000, total: 163000, marginPct: 38.7 },
];

const summaryTotals = {
  labor: productData.reduce((s, p) => s + p.labor, 0),
  travel: productData.reduce((s, p) => s + p.travel, 0),
  donation: productData.reduce((s, p) => s + p.donation, 0),
  total: productData.reduce((s, p) => s + p.total, 0),
  contractValue: 2500000,
};

const fmt = (n: number) =>
  n.toLocaleString("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0 });

const chartData = productData.map((p) => ({
  name: p.product.replace("เครื่อง ", ""),
  Labor: p.labor,
  Travel: p.travel,
  Donation: p.donation,
}));

/* ═══════ Component ═══════ */
export default function CostSummaryPage() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  const marginImpact = summaryTotals.contractValue - summaryTotals.total;
  const marginPct = ((marginImpact / summaryTotals.contractValue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: NAVY }}>
        สรุปต้นทุนรายโครงการ
      </h1>

      {/* ── Project filter ── */}
      <div className="relative w-full max-w-xs">
        <select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          className="w-full appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: BORDER }}
        >
          {projects.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* ── Summary cards ── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {[
          { label: "Labor Cost", value: fmt(summaryTotals.labor), color: AZURE },
          { label: "Travel / Expense", value: fmt(summaryTotals.travel), color: WARNING },
          { label: "Donation / Freebie", value: fmt(summaryTotals.donation), color: GOV_RED },
          { label: "Total Cost", value: fmt(summaryTotals.total), color: NAVY },
          { label: "Contract Value", value: fmt(summaryTotals.contractValue), color: GREEN },
          { label: "Margin Impact", value: `${fmt(marginImpact)} (${marginPct}%)`, color: Number(marginPct) >= 0 ? GREEN : GOV_RED },
        ].map((c) => (
          <div key={c.label} className="rounded-xl border bg-white p-4 shadow-sm" style={{ borderColor: BORDER }}>
            <p className="text-xs text-gray-500">{c.label}</p>
            <p className="mt-1 text-lg font-bold" style={{ color: c.color }}>{c.value}</p>
          </div>
        ))}
      </div>

      {/* ── Chart ── */}
      <div className="rounded-xl border bg-white p-6 shadow-sm" style={{ borderColor: BORDER }}>
        <h2 className="mb-4 text-sm font-semibold" style={{ color: NAVY }}>
          Cost Breakdown by Product
        </h2>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
            <XAxis dataKey="name" tick={{ fill: INK, fontSize: 12 }} />
            <YAxis tick={{ fill: INK, fontSize: 12 }} tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}K`} />
            <Tooltip formatter={(value) => fmt(Number(value))} />
            <Legend />
            <Bar dataKey="Labor" stackId="a" fill={AZURE} radius={[0, 0, 0, 0]} />
            <Bar dataKey="Travel" stackId="a" fill={WARNING} />
            <Bar dataKey="Donation" stackId="a" fill={GOV_RED} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto rounded-lg border" style={{ borderColor: BORDER }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: NAVY, color: "#fff" }}>
              {["ผลิตภัณฑ์", "Labor Cost", "Travel", "Donation", "Total", "Margin %"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productData.map((p) => (
              <tr key={p.product} className="border-t hover:bg-gray-50" style={{ borderColor: BORDER }}>
                <td className="px-4 py-3 font-medium" style={{ color: INK }}>{p.product}</td>
                <td className="px-4 py-3 text-right" style={{ color: INK }}>{fmt(p.labor)}</td>
                <td className="px-4 py-3 text-right" style={{ color: INK }}>{fmt(p.travel)}</td>
                <td className="px-4 py-3 text-right" style={{ color: INK }}>{fmt(p.donation)}</td>
                <td className="px-4 py-3 text-right font-semibold" style={{ color: NAVY }}>{fmt(p.total)}</td>
                <td className="px-4 py-3 text-right">
                  <span
                    className="rounded-full px-2 py-0.5 text-xs font-medium"
                    style={{
                      backgroundColor: p.marginPct >= 30 ? "#D1FAE5" : "#FEF3C7",
                      color: p.marginPct >= 30 ? GREEN : WARNING,
                    }}
                  >
                    {p.marginPct.toFixed(1)}%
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
