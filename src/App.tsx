import { useMemo, useState } from 'react'
import FileUpload from './components/FileUpload'
import ChartTypeSelector from './components/ChartTypeSelector'
import AxisSelector from './components/AxisSelector'
import ChartDisplay from './components/ChartDisplay'
import type { ChartType, CsvRow } from './types'

export default function App() {
  const [data, setData] = useState<CsvRow[]>([])
  const [columns, setColumns] = useState<string[]>([])
  const [chartType, setChartType] = useState<ChartType>('bar')
  const [xAxis, setXAxis] = useState<string>('')
  const [yAxis, setYAxis] = useState<string>('')

  const numericColumns = useMemo(
    () =>
      columns.filter((col) =>
        data.some((row) => row[col]?.trim() !== '') &&
        data.every((row) => {
          const raw = row[col]?.trim()
          if (!raw) return true
          return Number.isFinite(Number(raw))
        })
      ),
    [columns, data]
  )

  const hasRenderableConfig = xAxis !== '' && yAxis !== ''

  return (
    <div className='min-h-screen p-8'>
      <h1 className='text-3xl font-bold text-center mb-8'>
        CSV Chart Converter
      </h1>
      <FileUpload
        onDataLoaded={(loadedData, cols) => {
          setData(loadedData)
          setColumns(cols)
          setXAxis(cols[0] || '')

          // Y o'qi uchun sonli ustunlarni default tanlaymiz.
          const numericCols = cols.filter((col) =>
            loadedData.some((row) => row[col]?.trim() !== '') &&
            loadedData.every((row) => {
              const raw = row[col]?.trim()
              if (!raw) return true
              return Number.isFinite(Number(raw))
            })
          )
          setYAxis(numericCols[0] || '')
        }}
      />
      {data.length > 0 && (
        <>
          <ChartTypeSelector value={chartType} onChange={setChartType} />
          <AxisSelector
            columns={columns}
            numericColumns={numericColumns}
            xAxis={xAxis}
            yAxis={yAxis}
            onXChange={setXAxis}
            onYChange={setYAxis}
          />
          {!hasRenderableConfig && (
            <p className='text-center text-amber-600 mb-4'>
              Grafik chizish uchun kamida bitta sonli ustun kerak.
            </p>
          )}
          {hasRenderableConfig && (
            <ChartDisplay
              data={data}
              chartType={chartType}
              xAxis={xAxis}
              yAxis={yAxis}
            />
          )}
        </>
      )}
    </div>
  )
}
