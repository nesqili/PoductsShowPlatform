import React, { useState, useMemo, useRef } from "react"
import { Search, Plus, Trash2, Building2, MapPin, Award, Settings2, X, Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Modal } from "@/components/ui/modal"
import { EditableCell } from "@/components/ui/editable-cell"
import { useToast } from "@/components/ui/toast"
import { companyTypes, type Company, type CompanyField } from "@/data/industry"
import { MarketOverview } from "@/components/MarketOverview"
import { type MarketData } from "@/data/market"
import { exportToExcel, importFromExcel, pickExcelFile } from "@/lib/excel"
import { cn } from "@/lib/utils"

interface Props {
  data: Company[]
  fields: CompanyField[]
  onUpdate: (id: string, field: string, value: string) => void
  onAdd: (type: string) => Company
  onRemove: (id: string) => void
  onAddField: (label: string) => string
  onRemoveField: (fieldId: string) => void
  onImport: (rows: Record<string, string>[]) => void
  marketData: MarketData
  onUpdateMarketData: (updater: (prev: MarketData) => MarketData) => void
  readOnly?: boolean
}

const typeBadgeClass: Record<string, string> = {
  "品牌商": "badge-brand",
  "ODM": "badge-odm",
  "方案商": "badge-solution",
  "芯片商": "badge-supplier",
  "传感器/模组": "badge-optional",
  "其他": "badge-suggested",
}

export function IndustryPage({ data, fields, onUpdate, onAdd, onRemove, onAddField, onRemoveField, onImport, marketData, onUpdateMarketData, readOnly }: Props) {
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState("全部")
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)
  const [showFieldManager, setShowFieldManager] = useState(false)
  const [newFieldName, setNewFieldName] = useState("")
  const { toast } = useToast()

  const filtered = useMemo(() => {
    return data.filter(c => {
      const matchSearch = !search || (c.name || "").includes(search) || (c.coreBusiness || "").includes(search)
      const matchType = filterType === "全部" || c.type === filterType
      return matchSearch && matchType
    })
  }, [data, search, filterType])

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { "全部": data.length }
    data.forEach(c => { counts[c.type] = (counts[c.type] || 0) + 1 })
    return counts
  }, [data])

  const handleAdd = () => {
    if (readOnly) return
    const company = onAdd(filterType === "全部" ? "品牌商" : filterType)
    setSelectedCompany(company)
    toast("已添加新企业")
  }

  const handleDelete = (id: string) => {
    if (readOnly) return
    onRemove(id)
    if (selectedCompany?.id === id) setSelectedCompany(null)
    toast("已删除企业", "info")
  }

  const handleAddField = () => {
    if (newFieldName.trim()) {
      onAddField(newFieldName.trim())
      setNewFieldName("")
      toast("已添加字段: " + newFieldName.trim())
    }
  }

  const handleExport = () => {
    exportToExcel(fields, data, "行业信息_企业数据")
    toast("已导出Excel文件")
  }

  const handleImport = async () => {
    const file = await pickExcelFile()
    if (!file) return
    try {
      const rows = await importFromExcel(file, fields)
      if (rows.length === 0) {
        toast("未读取到有效数据", "error")
        return
      }
      onImport(rows)
      toast(`已导入 ${rows.length} 条企业数据`)
    } catch {
      toast("导入失败，请检查文件格式", "error")
    }
  }

  const currentCompany = selectedCompany ? data.find(c => c.id === selectedCompany.id) || null : null

  // Split fields: regular fields vs description-like (multiline) fields
  const regularFields = fields.filter(f => f.id !== "description" && f.id !== "coreBusiness")
  const multilineFields = fields.filter(f => f.id === "description" || f.id === "coreBusiness")

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">行业信息</h1>
        <p className="text-sm text-muted-foreground mt-1">扫地机器人行业市场概览与企业信息</p>
      </div>

      {/* Market overview charts */}
      <MarketOverview data={marketData} onUpdate={onUpdateMarketData} readOnly={readOnly} />

      {/* Enterprise section heading */}
      <div className="flex items-center gap-2 mb-4 mt-2">
        <h2 className="text-lg font-semibold text-foreground">企业信息</h2>
        <span className="text-xs text-muted-foreground">({data.length} 家企业)</span>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
        {["全部", ...companyTypes].map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={cn("stat-card text-left", filterType === type && "ring-2 ring-primary/30")}
          >
            <div className="text-xs text-muted-foreground">{type}</div>
            <div className="text-xl font-bold text-foreground mt-1">{typeCounts[type] || 0}</div>
          </button>
        ))}
      </div>

      {/* Search and actions */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索企业名称或业务..."
            className="w-full rounded-lg border bg-card pl-9 pr-4 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
          />
        </div>
        {!readOnly && (
          <>
            <Button variant="outline" size="sm" onClick={() => setShowFieldManager(true)}>
              <Settings2 className="h-3.5 w-3.5 mr-1.5" /> 管理字段
            </Button>
            <Button onClick={handleAdd} size="sm">
              <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加企业
            </Button>
            <Button variant="outline" size="sm" onClick={handleImport}>
              <Upload className="h-3.5 w-3.5 mr-1.5" /> 导入
            </Button>
          </>
        )}
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="h-3.5 w-3.5 mr-1.5" /> 导出
        </Button>
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(company => (
          <Card
            key={company.id}
            className="cursor-pointer hover:card-shadow-hover transition-all duration-200 group"
            onClick={() => setSelectedCompany(company)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-primary/5 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground">{company.name}</h3>
                    <span className={cn("inline-block mt-0.5 px-1.5 py-0.5 rounded text-2xs font-medium", typeBadgeClass[company.type] || "badge-brand")}>
                      {company.type}
                    </span>
                  </div>
                </div>
                {!readOnly && (
                  <button
                    onClick={e => { e.stopPropagation(); handleDelete(company.id) }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {company.coreBusiness || "暂无描述"}
              </p>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t">
                {company.region && (
                  <span className="flex items-center gap-1 text-2xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {company.region}
                  </span>
                )}
                {company.patents && (
                  <span className="flex items-center gap-1 text-2xs text-muted-foreground">
                    <Award className="h-3 w-3" /> {company.patents}项专利
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail modal */}
      <Modal
        open={!!currentCompany}
        onClose={() => setSelectedCompany(null)}
        title={currentCompany?.name || ""}
        size="xl"
      >
        {currentCompany && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {regularFields.map(field => (
                <div key={field.id} className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                  {readOnly ? (
                    <div className="text-sm text-foreground px-3 py-1.5 border rounded-md min-h-[28px]">
                      {currentCompany[field.id] || "-"}
                    </div>
                  ) : (
                    <EditableCell
                      value={currentCompany[field.id] || ""}
                      onSave={v => { onUpdate(currentCompany.id, field.id, v); toast("已更新") }}
                      className="border rounded-md px-3 py-1.5"
                    />
                  )}
                </div>
              ))}
            </div>
            {multilineFields.map(field => (
              <div key={field.id} className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                {readOnly ? (
                  <div className="text-sm text-foreground px-3 py-1.5 border rounded-md min-h-[28px]">
                    {currentCompany[field.id] || "-"}
                  </div>
                ) : (
                  <EditableCell
                    value={currentCompany[field.id] || ""}
                    onSave={v => { onUpdate(currentCompany.id, field.id, v); toast("已更新") }}
                    multiline
                    className="border rounded-md px-3 py-1.5"
                  />
                )}
              </div>
            ))}
            {!readOnly && (
              <div className="flex justify-end pt-2">
                <Button variant="destructive" size="sm" onClick={() => handleDelete(currentCompany.id)}>
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" /> 删除此企业
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Field manager modal */}
      <Modal open={showFieldManager} onClose={() => setShowFieldManager(false)} title="管理企业字段" size="md">
        <p className="text-xs text-muted-foreground mb-3">添加或删除企业信息字段，所有企业将共享相同的字段配置</p>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              value={newFieldName}
              onChange={e => setNewFieldName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleAddField() }}
              placeholder="新字段名称，如：成立时间"
              className="flex-1 rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Button size="sm" onClick={handleAddField}>添加</Button>
          </div>
          <div className="space-y-1 max-h-[400px] overflow-y-auto">
            {fields.map(f => (
              <div key={f.id} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-secondary/50 transition-colors">
                <span className="text-sm text-foreground">{f.label}</span>
                <button
                  onClick={() => { onRemoveField(f.id); toast("已删除字段: " + f.label, "info") }}
                  className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  )
}
