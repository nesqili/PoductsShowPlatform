import React, { useState } from "react"
import { Plus, Trash2, Cpu, ChevronDown, ChevronRight, Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EditableCell } from "@/components/ui/editable-cell"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"
import { socFields, type SocChip } from "@/data/soc-chips"
import { exportToExcel, importFromExcel, pickExcelFile } from "@/lib/excel"
import { cn } from "@/lib/utils"

interface Props {
  data: SocChip[]
  onUpdate: (id: string, field: keyof SocChip, value: string) => void
  onAdd: () => SocChip
  onRemove: (id: string) => void
  onImport: (rows: Record<string, string>[]) => void
  readOnly?: boolean
}

const groupColors: Record<string, string> = {
  "基本信息": "border-l-primary",
  "处理器": "border-l-accent",
  "存储": "border-l-success",
  "视频": "border-l-warning",
  "音频": "border-l-destructive",
  "接口": "border-l-info",
}

export function SocChipsPage({ data, onUpdate, onAdd, onRemove, onImport, readOnly }: Props) {
  const [selectedChip, setSelectedChip] = useState<SocChip | null>(null)
  const [viewMode, setViewMode] = useState<"table" | "card">("table")
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set())
  const { toast } = useToast()

  const socColumns = socFields.map(f => ({ id: f.key, label: f.label }))

  const handleExport = () => {
    exportToExcel(socColumns, data as any, "主控芯片")
    toast("已导出Excel文件")
  }

  const handleImport = async () => {
    const file = await pickExcelFile()
    if (!file) return
    try {
      const rows = await importFromExcel(file, socColumns)
      if (rows.length === 0) { toast("未读取到有效数据", "error"); return }
      onImport(rows)
      toast(`已导入 ${rows.length} 条芯片数据`)
    } catch { toast("导入失败，请检查文件格式", "error") }
  }

  const toggleGroup = (group: string) => {
    setCollapsedGroups(prev => {
      const next = new Set(prev)
      if (next.has(group)) next.delete(group)
      else next.add(group)
      return next
    })
  }

  const groups = Array.from(new Set(socFields.map(f => f.group)))

  const handleAdd = () => {
    if (readOnly) return
    const chip = onAdd()
    setSelectedChip(chip)
    toast("已添加新芯片")
  }

  const currentChip = selectedChip ? data.find(c => c.id === selectedChip.id) || null : null

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">主控芯片</h1>
          <p className="text-sm text-muted-foreground mt-1">扫地机器人主控SoC芯片规格对比，支持编辑和新增</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border overflow-hidden">
            <button
              onClick={() => setViewMode("table")}
              className={cn("px-3 py-1.5 text-xs font-medium transition-colors", viewMode === "table" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground")}
            >
              表格
            </button>
            <button
              onClick={() => setViewMode("card")}
              className={cn("px-3 py-1.5 text-xs font-medium transition-colors", viewMode === "card" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground")}
            >
              卡片
            </button>
          </div>
          {!readOnly && (
            <>
              <Button size="sm" onClick={handleAdd}>
                <Plus className="h-3.5 w-3.5 mr-1.5" /> 添加芯片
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
      </div>

      {viewMode === "table" ? (
        /* Comparison table */
        <div className="rounded-lg border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-sm)" }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="table-header-bg border-b">
                  <th className="sticky left-0 z-10 bg-card px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground min-w-[120px]">规格项</th>
                  {data.map(chip => (
                    <th key={chip.id} className="px-3 py-2.5 text-center text-xs font-semibold text-foreground min-w-[140px]">
                      <div className="flex items-center justify-center gap-1.5">
                        <Cpu className="h-3.5 w-3.5 text-primary" />
                        <span>{chip.chipName || "未命名"}</span>
                        <button
                          onClick={() => { onRemove(chip.id); toast("已删除芯片", "info") }}
                          className="p-0.5 rounded text-muted-foreground hover:text-destructive transition-colors ml-1"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-2xs text-muted-foreground font-normal mt-0.5">{chip.company}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map(group => (
                  <React.Fragment key={group}>
                    <tr
                      className="cursor-pointer hover:bg-secondary/30 transition-colors"
                      onClick={() => toggleGroup(group)}
                    >
                      <td colSpan={data.length + 1} className={cn("px-3 py-2 border-l-2 font-semibold text-xs text-muted-foreground", groupColors[group])}>
                        <div className="flex items-center gap-1.5">
                          {collapsedGroups.has(group) ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                          {group}
                        </div>
                      </td>
                    </tr>
                    {!collapsedGroups.has(group) && socFields.filter(f => f.group === group).map(field => (
                      <tr key={field.key} className="border-b last:border-b-0 table-row-hover transition-colors">
                        <td className={cn("sticky left-0 z-10 bg-card px-3 py-1 text-xs text-muted-foreground font-medium border-l-2", groupColors[group])}>
                          {field.label}
                        </td>
                        {data.map(chip => (
                          <td key={chip.id} className="px-1 py-0.5 text-center">
                            <EditableCell
                              value={chip[field.key]}
                              onSave={v => onUpdate(chip.id, field.key, v)}
                              placeholder="-"
                              className="text-center"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Card view */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.map(chip => (
            <Card
              key={chip.id}
              className="cursor-pointer hover:card-shadow-hover transition-all duration-200 group"
              onClick={() => setSelectedChip(chip)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                      <Cpu className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-sm">{chip.chipName || "未命名"}</CardTitle>
                      <p className="text-2xs text-muted-foreground">{chip.company}</p>
                    </div>
                  </div>
                  {!readOnly && (
                    <button
                      onClick={e => { e.stopPropagation(); onRemove(chip.id); toast("已删除", "info") }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-all"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { label: "CPU", value: chip.cpu },
                    { label: "NPU", value: chip.npu },
                    { label: "制程", value: chip.process },
                    { label: "价格", value: chip.price },
                  ].map(item => (
                    <div key={item.label} className="space-y-0.5">
                      <div className="text-muted-foreground text-2xs">{item.label}</div>
                      <div className="text-foreground font-medium truncate">{item.value || "-"}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Detail modal */}
      <Modal open={!!currentChip} onClose={() => setSelectedChip(null)} title={currentChip ? `${currentChip.company} ${currentChip.chipName}` : ""} size="xl">
        {currentChip && (
          <div className="space-y-5">
            {groups.map(group => (
              <div key={group}>
                <h3 className={cn("text-sm font-semibold text-muted-foreground mb-3 pl-2 border-l-2", groupColors[group])}>{group}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socFields.filter(f => f.group === group).map(field => (
                    <div key={field.key} className="space-y-1">
                      <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                      <EditableCell
                        value={currentChip[field.key]}
                        onSave={v => { onUpdate(currentChip.id, field.key, v); toast("已更新") }}
                        className="border rounded-md px-3 py-1.5"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  )
}
