import React, { useState, useMemo } from "react"
import { Plus, Trash2, Columns, X, Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditableCell } from "@/components/ui/editable-cell"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import type { InterfaceRequirement } from "@/data/interfaces"
import type { InterfaceColumn } from "@/hooks/useStore"
import { exportToExcel, importFromExcel, pickExcelFile } from "@/lib/excel"
import { cn } from "@/lib/utils"

interface Props {
  data: InterfaceRequirement[]
  columns: InterfaceColumn[]
  onUpdate: (id: string, field: string, value: string) => void
  onAdd: (category: string) => InterfaceRequirement
  onRemove: (id: string) => void
  onAddColumn: (label: string) => string
  onRemoveColumn: (colId: string) => void
  onImport: (rows: Record<string, string>[]) => void
  readOnly?: boolean
}

const priorityStyles: Record<string, string> = {
  "必要": "badge-required",
  "可选": "badge-optional",
  "可选项": "badge-optional",
  "建议": "badge-suggested",
}

export function InterfacesPage({ data, columns, onUpdate, onAdd, onRemove, onAddColumn, onRemoveColumn, onImport, readOnly }: Props) {
  const [activeCategory, setActiveCategory] = useState("全部")
  const [showColManager, setShowColManager] = useState(false)
  const [newColName, setNewColName] = useState("")
  const { toast } = useToast()

  const handleExport = () => {
    exportToExcel(columns, data as any, "接口需求")
    toast("已导出Excel文件")
  }

  const handleImport = async () => {
    const file = await pickExcelFile()
    if (!file) return
    try {
      const rows = await importFromExcel(file, columns)
      if (rows.length === 0) { toast("未读取到有效数据", "error"); return }
      onImport(rows)
      toast(`已导入 ${rows.length} 条接口需求`)
    } catch { toast("导入失败，请检查文件格式", "error") }
  }

  const categories = useMemo(() => {
    const cats = Array.from(new Set(data.map(d => d.category)))
    return ["全部", ...cats]
  }, [data])

  const filtered = useMemo(() => {
    if (activeCategory === "全部") return data
    return data.filter(d => d.category === activeCategory)
  }, [data, activeCategory])

  const grouped = useMemo(() => {
    const groups: Record<string, InterfaceRequirement[]> = {}
    filtered.forEach(item => {
      if (!groups[item.category]) groups[item.category] = []
      groups[item.category].push(item)
    })
    return groups
  }, [filtered])

  const handleAdd = () => {
    if (readOnly) return
    const cat = activeCategory === "全部" ? "外围接口-I2C" : activeCategory
    onAdd(cat)
    toast("已添加新接口需求")
  }

  const handleAddCol = () => {
    if (newColName.trim()) {
      onAddColumn(newColName.trim())
      setNewColName("")
      toast("已添加列: " + newColName.trim())
    }
  }

  const totalRequired = data.filter(d => d.priority === "必要").length
  const totalOptional = data.filter(d => d.priority === "可选" || d.priority === "可选项").length

  // Determine which columns to use for rendering
  // "priority" column gets special badge rendering
  const isPriorityCol = (colId: string) => colId === "priority"
  // "category" column is used for grouping, skip in table body
  const isGroupingCol = (colId: string) => colId === "category" || colId === "function"
  const tableColumns = columns.filter(c => !isGroupingCol(c.id))

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">接口需求</h1>
        <p className="text-sm text-muted-foreground mt-1">扫地机器人主控芯片的接口资源需求整理</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6 max-w-lg">
        <div className="stat-card">
          <div className="text-xs text-muted-foreground">总需求</div>
          <div className="text-xl font-bold text-foreground mt-1">{data.length}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs text-muted-foreground">必要接口</div>
          <div className="text-xl font-bold text-destructive mt-1">{totalRequired}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs text-muted-foreground">可选接口</div>
          <div className="text-xl font-bold text-info mt-1">{totalOptional}</div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex items-center gap-1 border-b mb-5 overflow-x-auto">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-3 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors -mb-px",
              activeCategory === cat
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mb-4">
        {!readOnly && (
          <>
            <Button variant="outline" size="sm" onClick={() => setShowColManager(true)}>
              <Columns className="h-3.5 w-3.5 mr-1.5" /> 管理列
            </Button>
            <Button size="sm" onClick={handleAdd}>
              <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加需求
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

      {/* Tables grouped by category */}
      <div className="space-y-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="inline-block w-1 h-4 rounded-full bg-primary" />
              {category}
              <span className="text-xs text-muted-foreground font-normal">
                ({items[0]?.function})
              </span>
            </h3>
            <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="table-header-bg border-b">
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-10">#</th>
                      {tableColumns.map(col => (
                        <th key={col.id} className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground min-w-[100px]">
                          {col.label}
                        </th>
                      ))}
                      {!readOnly && <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-12">操作</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, idx) => (
                      <tr key={item.id} className="border-b last:border-b-0 table-row-hover transition-colors">
                        <td className="px-3 py-1 text-xs text-muted-foreground">{(item as any).index || idx + 1}</td>
                        {tableColumns.map(col => (
                          <td key={col.id} className="px-1 py-0.5">
                            {isPriorityCol(col.id) ? (
                              <span
                                className={cn(
                                  "inline-block px-2 py-0.5 rounded text-xs font-medium",
                                  !readOnly && "cursor-pointer",
                                  priorityStyles[(item as any)[col.id]] || "badge-suggested"
                                )}
                                onClick={() => {
                                  if (readOnly) return
                                  const priorities = ["必要", "可选", "建议"]
                                  const cur = (item as any)[col.id] || "必要"
                                  const nextIdx = (priorities.indexOf(cur) + 1) % priorities.length
                                  onUpdate(item.id, col.id, priorities[nextIdx])
                                }}
                              >
                                {(item as any)[col.id] || "必要"}
                              </span>
                            ) : readOnly ? (
                              <div className="px-2 py-1 text-sm">{(item as any)[col.id] || "-"}</div>
                            ) : (
                              <EditableCell
                                value={(item as any)[col.id] || ""}
                                onSave={v => onUpdate(item.id, col.id, v)}
                                placeholder="-"
                              />
                            )}
                          </td>
                        ))}
                        {!readOnly && (
                          <td className="px-3 py-1">
                            <button
                              onClick={() => { onRemove(item.id); toast("已删除", "info") }}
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
          </div>
        ))}
      </div>

      {/* Column manager */}
      <Modal open={showColManager} onClose={() => setShowColManager(false)} title="管理接口需求列" size="md">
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
