import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { formatCurrency } from '../../utils/formatCurrency'

/**
 * Format "2026-01" → "Jan '26" for the X-axis labels.
 */
function formatMonth(monthStr) {
  if (!monthStr) return ''
  const [year, month] = monthStr.split('-')
  const d = new Date(Number(year), Number(month) - 1, 1)
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
}

/**
 * Custom tooltip shown on bar hover.
 */
function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-lg px-3 py-2 text-sm">
      <p className="font-semibold text-gray-700 mb-0.5">{formatMonth(label)}</p>
      <p className="text-red-500 font-medium">
        {formatCurrency(payload[0].value, currency)}
      </p>
    </div>
  )
}

/**
 * MonthlyBarChart
 *
 * Props:
 *   monthlyExpenses — { "2026-01": 10500, "2026-02": 5000, ... }
 *   currency        — user's preferred currency
 */
export default function MonthlyBarChart({ monthlyExpenses = {}, currency }) {
  const data = Object.entries(monthlyExpenses).map(([month, value]) => ({
    month,
    amount: Number(value),
  }))

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No monthly data available.
      </div>
    )
  }

  // Highlight the highest bar
  const maxAmount = Math.max(...data.map((d) => d.amount))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="month"
          tickFormatter={formatMonth}
          tick={{ fontSize: 12, fill: '#6b7280' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => {
            // Compact format for large numbers
            if (v >= 1000) return `${(v / 1000).toFixed(0)}k`
            return v
          }}
          tick={{ fontSize: 12, fill: '#6b7280' }}
          axisLine={false}
          tickLine={false}
          width={45}
        />
        <Tooltip
          content={<CustomTooltip currency={currency} />}
          cursor={{ fill: '#f3f4f6' }}
        />
        <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={60}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.amount === maxAmount ? '#2563eb' : '#93c5fd'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
