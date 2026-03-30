import React, { useState } from "react"
import { Plus, Trash2, X, Columns } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditableCell } from "@/components/ui/editable-cell"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import { generateId } from "@/lib/utils"

interface Props {
  pageId: string
  pageName: string
  data: { columns: { id: string; label: string }[]; rows: Record<string, string>[] }
  onUpdate: (pageId: string, data: { columns: { id: string; label: string }[]; rows: Record<string, string>[] }) => void
  readOnly?: boolean
}

export function CustomPage({ pageId, pageName, data, onUpdate, readOnly }: Props) {
  const [showColManager, setShowColManager] = useState(false)
  const [newColName, setNewColName] = useState("")
  const { toast } = useToast()

  const handleAddRow = () => {
    const newRow: Record<string, string> = { id: generateId() }
    data.columns.forEach(c => { newRow[c.id] = "" })
    onUpdate(pageId, { ...data, rows: [...data.rows, newRow] })
    toast("已添加新行")
  }

  const handleRemoveRow = (rowId: string) => {
    onUpdate(pageId, { ...data, rows: data.rows.filter(r => r.id !== rowId) })
    toast("已删除", "info")
  }

  const handleUpdateCell = (rowId: string, colId: string, value: string) => {
    onUpdate(pageId, {
      ...data,
      rows: data.rows.map(r => r.id === rowId ? { ...r, [colId]: value } : r)
    })
  }

  const handleAddCol = () => {
    if (newColName.trim()) {
      const colId = "col_" + generateId()
      onUpdate(pageId, { ...data, columns: [...data.columns, { id: colId, label: newColName.trim() }] })
      setNewColName("")
      toast("已添加列: " + newColName.trim())
    }
  }

  const handleRemoveCol = (colId: string) => {
    onUpdate(pageId, { ...data, columns: data.columns.filter(c => c.id !== colId) })
    toast("已删除列", "info")
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">{pageName}</h1>
        <p className="text-sm text-muted-foreground mt-1">自定义页面 - 点击单元格编辑内容</p>
      </div>

      {/* Toolbar */}
      {!readOnly && (
        <div className="flex items-center gap-2 mb-4">
          <Button variant="outline" size="sm" onClick={() => setShowColManager(true)}>
            <Columns className="h-3.5 w-3.5 mr-1.5" /> 管理列
          </Button>
          <Button size="sm" onClick={handleAddRow}>
            <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加行
          </Button>
        </div>
      )}

      {/* Table */}
      <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-header-bg border-b">
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-10">#</th>
                {data.columns.map(col => (
                  <th key={col.id} className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground min-w-[120px]">
                    {col.label}
                  </th>
                ))}
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground w-12">操作</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, idx) => (
                <tr key={row.id} className="border-b last:border-b-0 table-row-hover transition-colors">
                  <td className="px-3 py-1 text-xs text-muted-foreground">{idx + 1}</td>
                  {data.columns.map(col => (
                    <td key={col.id} className="px-1 py-0.5">
                      {readOnly ? (
                        <div className="px-2 py-1 text-sm">{row[col.id] || "-"}</div>
                      ) : (
                        <EditableCell
                          value={row[col.id] || ""}
                          onSave={v => handleUpdateCell(row.id, col.id, v)}
                          placeholder="-"
                        />
                      )}
                    </td>
                  ))}
                  {!readOnly && (
                    <td className="px-3 py-1">
                      <button
                        onClick={() => handleRemoveRow(row.id)}
                        className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {data.rows.length === 0 && (
                <tr>
                  <td colSpan={data.columns.length + 2} className="px-3 py-8 text-center text-sm text-muted-foreground">
                    暂无数据，点击"添加行"开始
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Column manager */}
      <Modal open={showColManager} onClose={() => setShowColManager(false)} title="管理列" size="md">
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
            {data.columns.map(col => (
              <div key={col.id} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-secondary/50 transition-colors">
                <span className="text-sm text-foreground">{col.label}</span>
                <button
                  onClick={() => handleRemoveCol(col.id)}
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
