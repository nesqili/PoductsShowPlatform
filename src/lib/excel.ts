import * as XLSX from "xlsx"

/**
 * Export data to an Excel file and trigger download.
 * @param columns Array of { id, label } for column headers
 * @param rows Array of record objects keyed by column id
 * @param fileName The file name (without extension)
 */
export function exportToExcel(
  columns: { id: string; label: string }[],
  rows: Record<string, string>[],
  fileName: string
) {
  const header = columns.map(c => c.label)
  const data = rows.map(row => columns.map(c => row[c.id] || ""))
  const ws = XLSX.utils.aoa_to_sheet([header, ...data])

  // Auto-size columns
  ws["!cols"] = columns.map((_, i) => {
    const maxLen = Math.max(
      header[i].length,
      ...data.map(r => (r[i] || "").length)
    )
    return { wch: Math.min(Math.max(maxLen + 2, 8), 40) }
  })

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1")
  XLSX.writeFile(wb, `${fileName}.xlsx`)
}

/**
 * Import an Excel file and return parsed rows.
 * Uses the first row as headers and maps them to column ids by label matching.
 * @param file The File object to read
 * @param columns The expected column definitions
 * @returns Promise resolving to an array of row records
 */
export function importFromExcel(
  file: File,
  columns: { id: string; label: string }[]
): Promise<Record<string, string>[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const wb = XLSX.read(data, { type: "array" })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const raw: string[][] = XLSX.utils.sheet_to_json(ws, { header: 1 })

        if (raw.length < 2) {
          resolve([])
          return
        }

        const headerRow = raw[0].map(h => (h || "").toString().trim())

        // Build label -> column id mapping
        const labelToId: Record<string, string> = {}
        columns.forEach(c => { labelToId[c.label] = c.id })

        // Map header indices to column ids
        const colMapping: (string | null)[] = headerRow.map(h => labelToId[h] || null)

        const rows: Record<string, string>[] = []
        for (let i = 1; i < raw.length; i++) {
          const row: Record<string, string> = {}
          let hasData = false
          colMapping.forEach((colId, j) => {
            if (colId && raw[i][j] != null) {
              const val = raw[i][j].toString().trim()
              if (val) {
                row[colId] = val
                hasData = true
              }
            }
          })
          if (hasData) rows.push(row)
        }
        resolve(rows)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

/**
 * Create a hidden file input, trigger it, and return the selected file.
 */
export function pickExcelFile(): Promise<File | null> {
  return new Promise(resolve => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".xlsx,.xls,.csv"
    input.onchange = () => {
      resolve(input.files?.[0] || null)
    }
    input.click()
  })
}
