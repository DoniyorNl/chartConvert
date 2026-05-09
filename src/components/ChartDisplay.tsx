import { useMemo } from 'react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts'
import type { ChartDisplayProps } from '../types'

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function ChartDisplay({ data, chartType, xAxis, yAxis }: ChartDisplayProps) {
  const chartData = useMemo(
    () =>
      data.map((row) => ({
        ...row,
        [yAxis]: Number.isFinite(Number(row[yAxis])) ? Number(row[yAxis]) : 0,
      })),
    [data, yAxis]
  )

  if (!xAxis || !yAxis) return null

  if (chartType === 'bar') {
    return (
      <ResponsiveContainer width='100%' height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey={xAxis} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={yAxis} fill='#6366f1' radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  if (chartType === 'line') {
    return (
      <ResponsiveContainer width='100%' height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey={xAxis} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type='monotone'
            dataKey={yAxis}
            stroke='#6366f1'
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width='100%' height={400}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey={yAxis}
          nameKey={xAxis}
          cx='50%'
          cy='50%'
          outerRadius={150}
          label
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}