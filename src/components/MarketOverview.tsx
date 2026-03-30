import React, { useState } from "react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts"
import { TrendingUp, Globe2, DollarSign, MapPin, Pencil, Plus, Trash2, RotateCcw } from "lucide-react"
import { type MarketData, defaultMarketData } from "@/data/market"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { cn } from "@/lib/utils"

interface Props {
  data: MarketData
  onUpdate: (updater: (prev: MarketData) => MarketData) => void
  readOnly?: boolean
}

function CustomPieLabel({ cx, cy, midAngle, innerRadius, outerRadius, name, share }: any) {
  const RADIAN = Math.PI / 180
  const radius = outerRadius + 20
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  if (share < 6) return null
  return (
    <text x={x} y={y} textAnchor={x > cx ? "start" : "end"} dominantBaseline="central" className="text-[11px] fill-current text-foreground">
      {name} {share}%
    </text>
  )
}

type EditSection = "yearly" | "globalBrand" | "chinaBrand" | "price" | "region" | "tech" | null

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 8,
  fontSize: 12,
}

export function MarketOverview({ data, onUpdate, readOnly }: Props) {
  const [activeTab, setActiveTab] = useState<"overview" | "brand" | "price">("overview")
  const [editSection, setEditSection] = useState<EditSection>(null)

  const { yearlyData, globalBrandShare, chinaBrandShare, priceDistribution, regionDistribution, techSolutionShare } = data

  const latestYear = yearlyData[yearlyData.length - 1]
  const prevYear = yearlyData[yearlyData.length - 2]
  const hasEnoughYears = yearlyData.length >= 2

  const openEdit = (section: EditSection) => {
    if (!readOnly) setEditSection(section)
  }

  const handleReset = () => {
    onUpdate(() => defaultMarketData)
    setEditSection(null)
  }

  // --- Yearly data editing ---
  const updateYearlyCell = (idx: number, field: string, value: string) => {
    const num = parseFloat(value)
    if (isNaN(num)) return
    onUpdate(prev => ({
      ...prev,
      yearlyData: prev.yearlyData.map((row, i) =>
        i === idx ? { ...row, [field]: num } : row
      ),
    }))
  }
  const addYearlyRow = () => {
    const lastYear = yearlyData.length > 0 ? String(parseInt(yearlyData[yearlyData.length - 1].year) + 1) : "2026"
    onUpdate(prev => ({
      ...prev,
      yearlyData: [...prev.yearlyData, { year: lastYear, chinaVolume: 0, globalVolume: 0, chinaRevenue: 0, globalRevenue: 0 }],
    }))
  }
  const removeYearlyRow = (idx: number) => {
    onUpdate(prev => ({
      ...prev,
      yearlyData: prev.yearlyData.filter((_, i) => i !== idx),
    }))
  }

  // --- Generic array editing for brand/price/region/tech ---
  type DataKey = "globalBrandShare" | "chinaBrandShare" | "priceDistribution" | "regionDistribution" | "techSolutionShare"
  const updateArrayCell = (key: DataKey, idx: number, field: string, value: string) => {
    onUpdate(prev => ({
      ...prev,
      [key]: (prev[key] as any[]).map((row: any, i: number) =>
        i === idx ? { ...row, [field]: isNaN(parseFloat(value)) ? value : parseFloat(value) } : row
      ),
    }))
  }
  const addArrayRow = (key: DataKey, template: Record<string, any>) => {
    onUpdate(prev => ({
      ...prev,
      [key]: [...(prev[key] as any[]), template],
    }))
  }
  const removeArrayRow = (key: DataKey, idx: number) => {
    onUpdate(prev => ({
      ...prev,
      [key]: (prev[key] as any[]).filter((_: any, i: number) => i !== idx),
    }))
  }

  // Editable input helper
  const CellInput = ({ value, onChange, width, type = "text" }: { value: string | number; onChange: (v: string) => void; width?: string; type?: string }) => (
    <input
      className="rounded border bg-card px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20 w-full"
      style={width ? { width } : undefined}
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )

  // Section edit button (shown on hover of chart cards)
  const EditBtn = ({ section, className }: { section: EditSection; className?: string }) => {
    if (readOnly) return null
    return (
      <button
        onClick={e => { e.stopPropagation(); openEdit(section) }}
        className={cn("p-1 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors", className)}
        title="编辑数据"
      >
        <Pencil className="h-3.5 w-3.5" />
      </button>
    )
  }

  return (
    <div className="space-y-6 mb-8">
      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="stat-card group relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Globe2 className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground">全球出货量 ({latestYear?.year})</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{latestYear?.globalVolume ?? "-"}<span className="text-sm font-normal text-muted-foreground ml-1">万台</span></div>
          {hasEnoughYears && <div className="text-xs text-success mt-1">+{((latestYear.globalVolume / prevYear.globalVolume - 1) * 100).toFixed(1)}% YoY</div>}
          <EditBtn section="yearly" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100" />
        </div>
        <div className="stat-card group relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-accent" />
            </div>
            <span className="text-xs text-muted-foreground">中国出货量 ({latestYear?.year})</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{latestYear?.chinaVolume ?? "-"}<span className="text-sm font-normal text-muted-foreground ml-1">万台</span></div>
          {hasEnoughYears && <div className="text-xs text-success mt-1">+{((latestYear.chinaVolume / prevYear.chinaVolume - 1) * 100).toFixed(1)}% YoY</div>}
          <EditBtn section="yearly" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100" />
        </div>
        <div className="stat-card group relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-success" />
            </div>
            <span className="text-xs text-muted-foreground">全球市场规模</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{latestYear?.globalRevenue ?? "-"}<span className="text-sm font-normal text-muted-foreground ml-1">亿美元</span></div>
          {hasEnoughYears && <div className="text-xs text-success mt-1">+{((latestYear.globalRevenue / prevYear.globalRevenue - 1) * 100).toFixed(1)}% YoY</div>}
          <EditBtn section="yearly" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100" />
        </div>
        <div className="stat-card group relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <MapPin className="h-4 w-4 text-warning" />
            </div>
            <span className="text-xs text-muted-foreground">中国市场规模</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{latestYear?.chinaRevenue ?? "-"}<span className="text-sm font-normal text-muted-foreground ml-1">亿元</span></div>
          {hasEnoughYears && <div className="text-xs text-success mt-1">+{((latestYear.chinaRevenue / prevYear.chinaRevenue - 1) * 100).toFixed(1)}% YoY</div>}
          <EditBtn section="yearly" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b">
        {[
          { id: "overview" as const, label: "市场趋势" },
          { id: "brand" as const, label: "品牌份额" },
          { id: "price" as const, label: "价格&区域" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px",
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">全球 vs 中国出货量趋势 (万台)</h3>
            <EditBtn section="yearly" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={yearlyData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="globalVolume" name="全球" fill="hsl(224, 78%, 37%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="chinaVolume" name="中国" fill="hsl(187, 85%, 43%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">市场规模趋势</h3>
            <EditBtn section="yearly" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={yearlyData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="globalRevenue" name="全球(亿美元)" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="chinaRevenue" name="中国(亿元)" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-lg border bg-card p-4 lg:col-span-2 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">主要技术方案市场占比</h3>
            <EditBtn section="tech" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <ResponsiveContainer width={280} height={220}>
                <PieChart>
                  <Pie data={techSolutionShare} dataKey="share" nameKey="name" cx="50%" cy="50%" outerRadius={85} label={CustomPieLabel}>
                    {techSolutionShare.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {techSolutionShare.map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-sm shrink-0" style={{ background: item.color }} />
                    <span className="text-sm text-foreground min-w-[140px]">{item.name}</span>
                    <span className="text-sm font-semibold text-foreground">{item.share}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "brand" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">全球市场品牌份额</h3>
            <EditBtn section="globalBrand" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={globalBrandShare} dataKey="share" nameKey="name" cx="50%" cy="50%" outerRadius={95} innerRadius={40} label={CustomPieLabel}>
                  {globalBrandShare.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 justify-center">
              {globalBrandShare.map(b => (
                <div key={b.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: b.color }} />
                  <span className="text-muted-foreground">{b.name}</span>
                  <span className="font-medium text-foreground">{b.share}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">中国市场品牌份额</h3>
            <EditBtn section="chinaBrand" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={chinaBrandShare} dataKey="share" nameKey="name" cx="50%" cy="50%" outerRadius={95} innerRadius={40} label={CustomPieLabel}>
                  {chinaBrandShare.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 justify-center">
              {chinaBrandShare.map(b => (
                <div key={b.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: b.color }} />
                  <span className="text-muted-foreground">{b.name}</span>
                  <span className="font-medium text-foreground">{b.share}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "price" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">产品价格段分布</h3>
            <EditBtn section="price" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={priceDistribution} layout="vertical" barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" unit="%" />
                <YAxis type="category" dataKey="label" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" width={80} />
                <Tooltip formatter={(value) => `${value}%`} contentStyle={tooltipStyle} />
                <Bar dataKey="pct" name="占比" radius={[0, 4, 4, 0]}>
                  {priceDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-3">
              {priceDistribution.map(p => (
                <span key={p.segment} className="inline-flex items-center gap-1 text-2xs px-2 py-1 rounded-full bg-secondary/50">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                  {p.label}: {p.trend}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4 group relative" style={{ boxShadow: "var(--shadow-sm)" }}>
            <h3 className="text-sm font-semibold text-foreground mb-4">全球区域市场分布</h3>
            <EditBtn section="region" className="absolute top-3 right-3 opacity-0 group-hover:opacity-100" />
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={regionDistribution} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="region" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" unit="%" />
                <Tooltip formatter={(value) => `${value}%`} contentStyle={tooltipStyle} />
                <Bar dataKey="share" name="市场占比" radius={[4, 4, 0, 0]}>
                  {regionDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-3">
              {regionDistribution.map(r => (
                <span key={r.region} className="inline-flex items-center gap-1 text-2xs px-2 py-1 rounded-full bg-secondary/50">
                  <span className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                  {r.region}: 增长{r.growth}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      <Modal open={editSection !== null} onClose={() => setEditSection(null)} title={
        editSection === "yearly" ? "编辑年度市场数据" :
        editSection === "globalBrand" ? "编辑全球品牌份额" :
        editSection === "chinaBrand" ? "编辑中国品牌份额" :
        editSection === "price" ? "编辑价格分布" :
        editSection === "region" ? "编辑区域分布" :
        editSection === "tech" ? "编辑技术方案占比" : ""
      } size="xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">直接修改表格中的数值，更改会实时保存</p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> 恢复默认
            </Button>
          </div>

          {editSection === "yearly" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">年份</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">全球出货量(万台)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">中国出货量(万台)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">全球收入(亿美元)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">中国收入(亿元)</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyData.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.year} onChange={v => updateYearlyCell(idx, "year", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.globalVolume} type="number" onChange={v => updateYearlyCell(idx, "globalVolume", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.chinaVolume} type="number" onChange={v => updateYearlyCell(idx, "chinaVolume", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.globalRevenue} type="number" onChange={v => updateYearlyCell(idx, "globalRevenue", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.chinaRevenue} type="number" onChange={v => updateYearlyCell(idx, "chinaRevenue", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeYearlyRow(idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={addYearlyRow}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加年份
              </Button>
            </div>
          )}

          {editSection === "globalBrand" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">品牌</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">份额(%)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">出货量(万台)</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {globalBrandShare.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.name} onChange={v => updateArrayCell("globalBrandShare", idx, "name", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.share} type="number" onChange={v => updateArrayCell("globalBrandShare", idx, "share", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.volume} type="number" onChange={v => updateArrayCell("globalBrandShare", idx, "volume", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeArrayRow("globalBrandShare", idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => addArrayRow("globalBrandShare", { name: "新品牌", share: 0, volume: 0, color: "hsl(220, 14%, 70%)" })}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加品牌
              </Button>
            </div>
          )}

          {editSection === "chinaBrand" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">品牌</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">份额(%)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">出货量(万台)</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {chinaBrandShare.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.name} onChange={v => updateArrayCell("chinaBrandShare", idx, "name", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.share} type="number" onChange={v => updateArrayCell("chinaBrandShare", idx, "share", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.volume} type="number" onChange={v => updateArrayCell("chinaBrandShare", idx, "volume", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeArrayRow("chinaBrandShare", idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => addArrayRow("chinaBrandShare", { name: "新品牌", share: 0, volume: 0, color: "hsl(220, 14%, 70%)" })}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加品牌
              </Button>
            </div>
          )}

          {editSection === "price" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">价格段</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">标签</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">占比(%)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">趋势</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {priceDistribution.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.segment} onChange={v => updateArrayCell("priceDistribution", idx, "segment", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.label} onChange={v => updateArrayCell("priceDistribution", idx, "label", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.pct} type="number" onChange={v => updateArrayCell("priceDistribution", idx, "pct", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.trend} onChange={v => updateArrayCell("priceDistribution", idx, "trend", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeArrayRow("priceDistribution", idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => addArrayRow("priceDistribution", { segment: "", label: "新价格段", pct: 0, trend: "", color: "hsl(220, 14%, 70%)" })}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加价格段
              </Button>
            </div>
          )}

          {editSection === "region" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">区域</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">份额(%)</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">增长率</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {regionDistribution.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.region} onChange={v => updateArrayCell("regionDistribution", idx, "region", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.share} type="number" onChange={v => updateArrayCell("regionDistribution", idx, "share", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.growth} onChange={v => updateArrayCell("regionDistribution", idx, "growth", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeArrayRow("regionDistribution", idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => addArrayRow("regionDistribution", { region: "新区域", share: 0, growth: "0%", color: "hsl(220, 14%, 70%)" })}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加区域
              </Button>
            </div>
          )}

          {editSection === "tech" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">技术方案</th>
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">占比(%)</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {techSolutionShare.map((row, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-secondary/30">
                      <td className="py-1.5 px-2"><CellInput value={row.name} onChange={v => updateArrayCell("techSolutionShare", idx, "name", v)} /></td>
                      <td className="py-1.5 px-2"><CellInput value={row.share} type="number" onChange={v => updateArrayCell("techSolutionShare", idx, "share", v)} /></td>
                      <td className="py-1.5 px-1">
                        <button onClick={() => removeArrayRow("techSolutionShare", idx)} className="p-1 rounded text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Button variant="outline" size="sm" className="mt-3" onClick={() => addArrayRow("techSolutionShare", { name: "新方案", share: 0, color: "hsl(220, 14%, 70%)" })}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加方案
              </Button>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
