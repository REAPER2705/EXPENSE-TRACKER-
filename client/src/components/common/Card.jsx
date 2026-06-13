import React from 'react'

/**
 * Card — generic white rounded container.
 *
 * Props:
 *   className   — extra Tailwind classes to merge
 *   children    — card body content
 *   title       — optional heading rendered inside the card
 *   action      — optional node rendered top-right of the title row
 */
export default function Card({ children, className = '', title, action }) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h2 className="text-base font-semibold text-gray-800">{title}</h2>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  )
}
