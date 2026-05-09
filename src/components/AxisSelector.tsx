import type { AxisSelectorProps } from '../types'

export default function AxisSelector({
  columns,
  numericColumns,
  xAxis,
  yAxis,
  onXChange,
  onYChange,
}: AxisSelectorProps) {
  return (
    <div className='flex gap-6 justify-center my-4'>
      <div>
        <label className='block text-sm font-medium text-gray-600 mb-1'>
          X o'qi (kategoriya)
        </label>
        <select
          value={xAxis}
          onChange={(e) => onXChange(e.target.value)}
          className='border rounded-lg px-4 py-2'
        >
          {columns.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-600 mb-1'>
          Y o'qi (son)
        </label>
        <select
          value={yAxis}
          onChange={(e) => onYChange(e.target.value)}
          className='border rounded-lg px-4 py-2'
          disabled={numericColumns.length === 0}
        >
          {numericColumns.length === 0 ? (
            <option value=''>Sonli ustun topilmadi</option>
          ) : (
            numericColumns.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))
          )}
        </select>
      </div>
    </div>
  )
}