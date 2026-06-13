import React from 'react'

/**
 * SummaryCard — coloured stat tile for the dashboard.
 *
 * Props:
 *   title   — label text
 *   value   — formatted value string
 *   icon    — Lucide icon component
 *   color   — 'green' | 'red' | 'blue'
 */
export default function SummaryCard({ title, value, icon: Icon, color = 'blue' }) {
  const palette = {
    green: {
      bg:   'bg-green-50',
      icon: 'bg-green-100 text-green-600',
      text: 'text-green-700',
    },
    red: {
      bg:   'bg-red-50',
      icon: 'bg-red-100 text-red-600',
      text: 'text-red-700',
    },
    blue: {
      bg:   'bg-blue-50',
      icon: 'bg-blue-100 text-blue-600',
      text: 'text-blue-700',
    },
  }
  const p = palette[color] || palette.blue

  return (
    <div className={`${p.bg} rounded-xl p-5 flex items-center gap-4`}>
      <div className={`${p.icon} p-3 rounded-xl shrink-0`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </p>
        <p className={`text-xl font-bold mt-0.5 ${p.text}`}>{value}</p>
      </div>
    </div>
  )
}
