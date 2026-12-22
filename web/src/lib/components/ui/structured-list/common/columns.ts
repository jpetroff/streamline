export interface StructuredListColumn {
  /** Unique within the list. Use this key on each corresponding Cell. */
  key: string
  label: string
  /** One CSS grid track, such as '2fr' or 'auto'. Defaults to equal flexible widths. */
  width?: string
  /** Keep the name accessible but omit it visually when stacked. */
  hideStackedLabel?: boolean
}

export type Columns = readonly StructuredListColumn[]

export function columnTemplate(columns: Columns) {
  return columns.map(({ width }) => width ?? 'minmax(0, 1fr)').join(' ')
}

export function resolveColumn(columns: Columns, key: string) {
  const index = columns.findIndex((column) => column.key === key)
  if (index < 0) throw new Error(`Unknown StructuredList column: ${key}`)
  return { ...columns[index], position: index + 1 }
}
