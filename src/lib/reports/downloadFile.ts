import { Parser } from "@json2csv/plainjs/index.js"
import { error } from "@sveltejs/kit"
import type { Row } from "@tanstack/table-core"

type RowData = Record<string, unknown>

export function downloadCSV({ filename, content }: { filename: string, content: string }) {
  const blob = new Blob([content], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
export function rowsToCSV({ rows }: { rows: RowData[] }) {

  try {
    const opts = {}
    const parser = new Parser(opts)
    const csv = parser.parse(rows)
    return csv
  } catch (e) {
    console.log(e)
  }
}
export function processRows<T extends RowData, K extends keyof T & keyof RowData>({ rows, colKeys }: { rows: Row<T>[], colKeys: K[] }) {
  let csvRows = [];
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].getIsGrouped()) {
      for (let j = 0; j < rows[i].subRows.length; j++) {
        let row: RowData = {}
        for (let k = 0; k < colKeys.length; k++) {
          row[colKeys[k]] = rows[i].subRows[j].original[colKeys[k]]
        }
        csvRows.push(row)
      }
    } else {
      // if (!rows[i].getIsGrouped()) {
      csvRows.push(rows[i].original);
    }
  }
  return csvRows
}

export function exportTable<T extends Record<string, unknown>>({ filename, rows }: { filename: string, rows: T[] }) {
  // let csvRows = processRows({ rows, colKeys })
  let csv = rowsToCSV({ rows });
  if (!csv) error(500, 'Something went wrong');
  downloadCSV({ filename, content: csv });
}
