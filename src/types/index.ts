export type CsvRow = Record<string, string>
export type ChartType = 'bar' | 'line' | 'pie'

export interface AxisSelectorProps {
  columns: string[]
  numericColumns: string[]
  xAxis: string
  yAxis: string
  onXChange: (col: string) => void
  onYChange: (col: string) => void
}

export interface ChartDisplayProps {
  data: CsvRow[]
  chartType: ChartType
  xAxis: string
  yAxis: string
}

export interface ChartTypeSelectorProps {
  value: ChartType
  onChange: (type: ChartType) => void
}

export interface FileUploadProps {
  onDataLoaded: (data: CsvRow[], columns: string[]) => void
}