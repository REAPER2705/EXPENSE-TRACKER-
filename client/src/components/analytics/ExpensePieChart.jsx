import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { EXPENSE_CATEGORIES } from '../../constants/categories'
import { formatCurrency } from '../../utils/formatCurrency'

// Fallback colour for unknown categories
const FALLBACK_COLOR = '#94a3b8'

/**
 * Custom label rendered inside each pie slice — shows percentage.
 * Only renders if the slice is large enough to fit text.
 */
function renderCustomLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  if (percent < 0.05) return null          // skip tiny slices
  const RADIAN  = Math.PI / 180
  const radius  = innerRadius + (outerRadius - innerRadius) * 0.55
  const x       = cx + radius * Math.cos(-midAngle * RADIAN)
  const y       = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

/**
 * Custom tooltip shown on hover.
 */
function CustomTooltip({ active, payload, currency }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-lg px-3 py-2 text-sm">
      <p className="font-semibold text-gray-800 capitalize">{name}</p>
      <p className="text-gray-600">{formatCurrency(value, currency)}</p>
    </div>
  )
}

/**
 * ExpensePieChart
 *
 * Props:
 *   categoryBreakdown  — { food: 1200, travel: 500, ... }
 *   currency           — user's preferred currency
 */
export default function ExpensePieChart({ categoryBreakdown = {}, currency }) {
  // Build chart data from the breakdown object
  const data = Object.entries(categoryBreakdown)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => {
      const cat = EXPENSE_CATEGORIES.find((c) => c.value === key)
      return {
        name:  cat?.label || key,
        value: Number(value),
        color: cat?.color || FALLBACK_COLOR,
      }
    })
    .sort((a, b) => b.value - a.value)  // largest slice first

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No expense data available.
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={110}
          dataKey="value"
          labelLine={false}
          label={renderCustomLabel}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip currency={currency} />} />
        <Legend
          formatter={(value) => (
            <span className="text-xs text-gray-600 capitalize">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
