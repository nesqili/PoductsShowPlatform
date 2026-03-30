import React, { useState, useMemo } from "react"
import { Search, Plus, Trash2, Columns, X, Globe, Loader2, Download, Upload, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditableCell } from "@/components/ui/editable-cell"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import type { ProductRow, ProductColumn } from "@/data/products"
import { exportToExcel, importFromExcel, pickExcelFile } from "@/lib/excel"
import { cn } from "@/lib/utils"

interface Props {
  data: ProductRow[]
  columns: ProductColumn[]
  onUpdate: (id: string, field: string, value: string) => void
  onAdd: (prefill?: Record<string, string>) => ProductRow
  onRemove: (id: string) => void
  onAddColumn: (label: string) => string
  onRemoveColumn: (colId: string) => void
  onImport: (rows: Record<string, string>[]) => void
  readOnly?: boolean
}

// Brand detection patterns
const brandPatterns: [RegExp, string][] = [
  [/roborock|石头/i, "石头"],
  [/ecovacs|科沃斯/i, "科沃斯"],
  [/dreame|追觅/i, "追觅"],
  [/narwal|云鲸/i, "云鲸"],
  [/irobot/i, "iRobot"],
  [/xiaomi|小米|mijia|米家/i, "小米"],
  [/dji|大疆/i, "大疆"],
  [/eufy|anker|安克/i, "安克"],
  [/领贝|lingbei/i, "领贝"],
  [/华为|huawei/i, "华为"],
]

// Normalize string for fuzzy matching
function normalize(s: string): string {
  return s.toLowerCase().replace(/[\s\-_]+/g, "").replace(/pro|ultra|plus|max|omni|aivi/gi, m => m.toLowerCase())
}

export function ProductsPage({ data, columns, onUpdate, onAdd, onRemove, onAddColumn, onRemoveColumn, onImport, readOnly }: Props) {
  const [search, setSearch] = useState("")
  const [showColumnManager, setShowColumnManager] = useState(false)
  const [showSmartAdd, setShowSmartAdd] = useState(false)
  const [smartQuery, setSmartQuery] = useState("")
  const [smartSearching, setSmartSearching] = useState(false)
  const [smartResult, setSmartResult] = useState<{ prefill: Record<string, string>; matched: boolean } | null>(null)
  const [newColName, setNewColName] = useState("")
  const { toast } = useToast()

  const filtered = useMemo(() => {
    if (!search) return data
    const q = search.toLowerCase()
    return data.filter(row =>
      columns.some(col => (row[col.id] || "").toLowerCase().includes(q))
    )
  }, [data, search, columns])

  const handleAddRow = () => {
    onAdd()
    toast("已添加新产品")
  }

  const handleAddCol = () => {
    if (newColName.trim()) {
      onAddColumn(newColName.trim())
      setNewColName("")
      toast("已添加新列: " + newColName.trim())
    }
  }

  const handleExport = () => {
    exportToExcel(columns, data, "产品信息")
    toast("已导出Excel文件")
  }

  const handleImport = async () => {
    const file = await pickExcelFile()
    if (!file) return
    try {
      const rows = await importFromExcel(file, columns)
      if (rows.length === 0) {
        toast("未读取到有效数据", "error")
        return
      }
      onImport(rows)
      toast(`已导入 ${rows.length} 条产品数据`)
    } catch {
      toast("导入失败，请检查文件格式", "error")
    }
  }

  // Smart add: search existing data for matching products
  const handleSmartSearch = async () => {
    if (!smartQuery.trim()) return
    setSmartSearching(true)
    setSmartResult(null)

    const query = smartQuery.trim()
    const prefill: Record<string, string> = {}

    // 1. Detect brand from input
    for (const [pattern, brand] of brandPatterns) {
      if (pattern.test(query)) {
        prefill.company = brand
        break
      }
    }

    // 2. Extract model name
    const modelPatterns = [
      /([A-Z]\d{1,3}[A-Z]?\s*(?:Pro|Ultra|Plus|Max|Omni|AIVI)?(?:\s+(?:Pro|Ultra|Plus|Max|Omni|AIVI))?)/i,
      /(米家[^\s,，]+)/,
      /(Roomba\s*\w+)/i,
      /(Remo\s*\w+)/i,
    ]
    for (const pattern of modelPatterns) {
      const match = query.match(pattern)
      if (match) {
        prefill.model = match[1].trim()
        break
      }
    }

    // If URL, try to extract model from path
    if (query.startsWith("http") && !prefill.model) {
      const lastPart = query.split("/").pop()?.split("?")[0] || ""
      if (lastPart) prefill.model = lastPart
    }

    // If nothing extracted, treat the entire query as model
    if (!prefill.company && !prefill.model) {
      prefill.model = query
    }

    // 3. Search existing products for a match and prefill all fields
    const queryNorm = normalize(query)
    const modelNorm = prefill.model ? normalize(prefill.model) : ""

    let bestMatch: ProductRow | null = null
    let bestScore = 0

    for (const row of data) {
      const rowModel = normalize(row.model || "")
      const rowCompany = normalize(row.company || "")
      let score = 0

      // Exact model match
      if (modelNorm && rowModel === modelNorm) {
        score += 100
      }
      // Model contains query
      else if (modelNorm && rowModel.includes(modelNorm)) {
        score += 60
      }
      // Query contains model
      else if (modelNorm && modelNorm.includes(rowModel) && rowModel.length > 1) {
        score += 40
      }

      // Brand match bonus
      if (prefill.company && rowCompany === normalize(prefill.company)) {
        score += 20
      }

      // Full text match
      if (queryNorm.includes(rowModel) && rowModel.length > 1) {
        score += 30
      }

      if (score > bestScore) {
        bestScore = score
        bestMatch = row
      }
    }

    // If we found a good match, prefill from it
    if (bestMatch && bestScore >= 40) {
      columns.forEach(col => {
        if (col.id !== "id" && bestMatch![col.id]) {
          prefill[col.id] = bestMatch![col.id]
        }
      })
      // Override model if user provided something specific
      if (smartQuery.trim() !== bestMatch.model) {
        prefill.model = prefill.model || bestMatch.model || ""
      }
    }

    await new Promise(resolve => setTimeout(resolve, 400))

    setSmartResult({ prefill, matched: bestScore >= 40 })
    setSmartSearching(false)
  }

  const handleSmartConfirm = () => {
    if (!smartResult) return
    onAdd(smartResult.prefill)
    toast(`已添加产品: ${smartResult.prefill.company || ""} ${smartResult.prefill.model || "新产品"}`)
    setSmartQuery("")
    setSmartResult(null)
    setShowSmartAdd(false)
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">产品信息</h1>
        <p className="text-sm text-muted-foreground mt-1">扫地机器人头部品牌产品规格对比，所有单元格均可点击编辑</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索产品..."
            className="w-full rounded-lg border bg-card pl-9 pr-4 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
          />
        </div>
        {!readOnly && (
          <>
            <Button variant="outline" size="sm" onClick={() => setShowColumnManager(true)}>
              <Columns className="h-3.5 w-3.5 mr-1.5" /> 管理列
            </Button>
            <Button variant="outline" size="sm" onClick={() => { setShowSmartAdd(true); setSmartResult(null) }}>
              <Globe className="h-3.5 w-3.5 mr-1.5" /> 智能添加
            </Button>
            <Button size="sm" onClick={handleAddRow}>
              <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加产品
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

      {/* Data count */}
      <div className="text-xs text-muted-foreground mb-3">
        共 {filtered.length} 条产品 / {columns.length} 个字段
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header-bg border-b">
                <th className="sticky left-0 bg-card z-10 px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-10">#</th>
                {columns.map(col => (
                  <th key={col.id} className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground whitespace-nowrap"
                    style={{ minWidth: col.width || 100 }}>
                    {col.label}
                  </th>
                ))}
                {!readOnly && <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-12">操作</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr key={row.id} className="border-b last:border-b-0 table-row-hover transition-colors">
                  <td className="sticky left-0 bg-card z-10 px-3 py-1 text-xs text-muted-foreground">{idx + 1}</td>
                  {columns.map(col => (
                    <td key={col.id} className="px-1 py-0.5">
                      {readOnly ? (
                        <div className="px-2 py-1 text-sm">{row[col.id] || "-"}</div>
                      ) : (
                        <EditableCell
                          value={row[col.id] || ""}
                          onSave={v => onUpdate(row.id, col.id, v)}
                          placeholder="-"
                        />
                      )}
                    </td>
                  ))}
                  {!readOnly && (
                    <td className="px-3 py-1">
                      <button
                        onClick={() => { onRemove(row.id); toast("已删除产品", "info") }}
                        className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Smart add modal */}
      <Modal open={showSmartAdd} onClose={() => { setShowSmartAdd(false); setSmartResult(null) }} title="智能添加产品" size="lg">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            输入品牌+型号或产品链接，系统将从已有数据中匹配相近产品并自动填充参数。
          </p>
          <div className="flex gap-2">
            <input
              value={smartQuery}
              onChange={e => { setSmartQuery(e.target.value); setSmartResult(null) }}
              onKeyDown={e => { if (e.key === "Enter") handleSmartSearch() }}
              placeholder="例: 石头 G30 Pro 或 科沃斯 X1"
              className="flex-1 rounded-lg border bg-card px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              disabled={smartSearching}
            />
            <Button size="sm" onClick={handleSmartSearch} disabled={!smartQuery.trim() || smartSearching}>
              {smartSearching ? (
                <><Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" /> 搜索中</>
              ) : (
                <><Globe className="h-3.5 w-3.5 mr-1.5" /> 搜索</>
              )}
            </Button>
          </div>

          {/* Search results preview */}
          {smartResult && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {smartResult.matched ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-success px-2 py-1 rounded-full bg-success/10">
                    <Check className="h-3 w-3" /> 匹配到相近产品，已自动填充参数
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">未找到完全匹配的产品，将创建空白条目（已识别的信息已填入）</span>
                )}
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3 max-h-[300px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-2">
                  {columns.map(col => {
                    const val = smartResult.prefill[col.id]
                    if (!val) return null
                    return (
                      <div key={col.id} className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground min-w-[60px]">{col.label}:</span>
                        <span className="font-medium text-foreground">{val}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setSmartResult(null)}>重新搜索</Button>
                <Button size="sm" onClick={handleSmartConfirm}>
                  <Plus className="h-3.5 w-3.5 mr-1.5" /> 确认添加
                </Button>
              </div>
            </div>
          )}

          {!smartResult && !smartSearching && (
            <div className="text-2xs text-muted-foreground space-y-1">
              <p>支持以下输入方式:</p>
              <p>- 品牌 + 型号（如"科沃斯 X1 OMNI"、"追觅 X20"）</p>
              <p>- 纯型号名称（如"G30 Pro"）</p>
              <p>- 产品页面链接（自动识别品牌）</p>
              <p className="mt-2 text-muted-foreground/70">系统将从现有 {data.length} 条产品数据中智能匹配并补全参数</p>
            </div>
          )}
        </div>
      </Modal>

      {/* Column manager modal */}
      <Modal open={showColumnManager} onClose={() => setShowColumnManager(false)} title="管理列" size="md">
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              value={newColName}
              onChange={e => setNewColName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleAddCol() }}
              placeholder="新列名称"
              className="flex-1 rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Button size="sm" onClick={handleAddCol}>添加</Button>
          </div>
          <div className="space-y-1 max-h-[400px] overflow-y-auto">
            {columns.map(col => (
              <div key={col.id} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-secondary/50 transition-colors">
                <span className="text-sm text-foreground">{col.label}</span>
                <button
                  onClick={() => { onRemoveColumn(col.id); toast("已删除列: " + col.label, "info") }}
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
