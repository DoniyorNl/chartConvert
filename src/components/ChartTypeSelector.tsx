import type { ChartTypeSelectorProps } from '../types'

const types = [
  { value: 'bar', label: '■ Bar Chart' },
  { value: 'line', label: '■ Line Chart' },
  { value: 'pie', label: '■ Pie Chart' },
] as const

export default function ChartTypeSelector({ value, onChange }: ChartTypeSelectorProps) {
  return (
    <div className='flex gap-3 justify-center my-6'>
      {types.map((type) => (
        <button
          key={type.value}
          type='button'
          aria-pressed={value === type.value}
          onClick={() => onChange(type.value)}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            value === type.value
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-200 hover:border-indigo-400'
          }`}
        >
          {type.label}
        </button>
      ))}
    </div>
  )
}