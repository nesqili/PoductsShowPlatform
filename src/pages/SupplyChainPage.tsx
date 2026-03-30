import React, { useState } from "react"
import { Plus, Trash2, X, Columns, Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditableCell } from "@/components/ui/editable-cell"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import type { SupplyCategory } from "@/data/supply-chain"
import { exportToExcel, importFromExcel, pickExcelFile } from "@/lib/excel"
import { cn } from "@/lib/utils"

interface Props {
  data: SupplyCategory[]
  onUpdateItem: (categoryId: string, itemId: string, field: string, value: string) => void
  onAddItem: (categoryId: string) => void
  onRemoveItem: (categoryId: string, itemId: string) => void
  onAddColumn: (categoryId: string, label: string) => void
  onRemoveColumn: (categoryId: string, colId: string) => void
  onImportItems: (categoryId: string, rows: Record<string, string>[]) => void
  readOnly?: boolean
}

export function SupplyChainPage({ data, onUpdateItem, onAddItem, onRemoveItem, onAddColumn, onRemoveColumn, onImportItems, readOnly }: Props) {
  const [activeTab, setActiveTab] = useState(data[0]?.id || "")
  const [showColManager, setShowColManager] = useState(false)
  const [newColName, setNewColName] = useState("")
  const { toast } = useToast()

  const activeCat = data.find(c => c.id === activeTab)

  const handleAddCol = () => {
    if (newColName.trim() && activeCat) {
      onAddColumn(activeCat.id, newColName.trim())
      setNewColName("")
      toast("已添加列: " + newColName.trim())
    }
  }

  const handleExport = () => {
    if (!activeCat) return
    exportToExcel(activeCat.columns, activeCat.items, `供应链_${activeCat.name}`)
    toast("已导出Excel文件")
  }

  const handleImport = async () => {
    if (!activeCat) return
    const file = await pickExcelFile()
    if (!file) return
    try {
      const rows = await importFromExcel(file, activeCat.columns)
      if (rows.length === 0) { toast("未读取到有效数据", "error"); return }
      onImportItems(activeCat.id, rows)
      toast(`已导入 ${rows.length} 条数据`)
    } catch { toast("导入失败，请检查文件格式", "error") }
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">供应链信息</h1>
        <p className="text-sm text-muted-foreground mt-1">扫地机器人核心供应链器件信息，包括雷达、摄像头、电机等</p>
      </div>

      {/* Sub tabs */}
      <div className="flex items-center gap-1 border-b mb-5 overflow-x-auto">
        {data.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={cn(
              "px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px",
              activeTab === cat.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30"
            )}
          >
            {cat.name}
            <span className="ml-1.5 text-xs text-muted-foreground">({cat.items.length})</span>
          </button>
        ))}
      </div>

      {activeCat && (
        <>
          {/* Actions */}
          <div className="flex items-center gap-2 mb-4">
            {!readOnly && (
              <>
                <Button variant="outline" size="sm" onClick={() => setShowColManager(true)}>
                  <Columns className="h-3.5 w-3.5 mr-1.5" /> 管理列
                </Button>
                <Button size="sm" onClick={() => { onAddItem(activeCat.id); toast("已添加新条目") }}>
                  <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加条目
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

          {/* Table */}
          <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="table-header-bg border-b">
                    <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-10">#</th>
                    {activeCat.columns.map(col => (
                      <th key={col.id} className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground whitespace-nowrap min-w-[100px]">
                        {col.label}
                      </th>
                    ))}
                    <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-12">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCat.items.map((item, idx) => (
                    <tr key={item.id} className="border-b last:border-b-0 table-row-hover transition-colors">
                      <td className="px-3 py-1 text-xs text-muted-foreground">{idx + 1}</td>
                      {activeCat.columns.map(col => (
                        <td key={col.id} className="px-1 py-0.5">
                          {readOnly ? (
                            <div className="px-2 py-1 text-sm">{item[col.id] || "-"}</div>
                          ) : (
                            <EditableCell
                              value={item[col.id] || ""}
                              onSave={v => onUpdateItem(activeCat.id, item.id, col.id, v)}
                              placeholder="-"
                            />
                          )}
                        </td>
                      ))}
                      {!readOnly && (
                        <td className="px-3 py-1">
                          <button
                            onClick={() => { onRemoveItem(activeCat.id, item.id); toast("已删除", "info") }}
                            className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                  {activeCat.items.length === 0 && (
                    <tr>
                      <td colSpan={activeCat.columns.length + 2} className="px-3 py-8 text-center text-sm text-muted-foreground">
                        暂无数据，点击上方"添加条目"开始
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Column manager */}
          <Modal open={showColManager} onClose={() => setShowColManager(false)} title={`管理列 - ${activeCat.name}`} size="md">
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
                {activeCat.columns.map(col => (
                  <div key={col.id} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-secondary/50 transition-colors">
                    <span className="text-sm text-foreground">{col.label}</span>
                    <button
                      onClick={() => { onRemoveColumn(activeCat.id, col.id); toast("已删除列", "info") }}
                      className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Modal>
        </>
      )}
    </div>
  )
}
