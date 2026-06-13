import React from 'react'

/**
 * Loader
 *
 * Props:
 *   fullScreen  — centre spinner over the entire viewport (default: false)
 *   size        — spinner diameter class (default: 'w-10 h-10')
 *   text        — optional label below the spinner
 */
export default function Loader({
  fullScreen = false,
  size       = 'w-10 h-10',
  text,
}) {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`${size} border-4 border-blue-600 border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {text && <p className="text-sm text-gray-500">{text}</p>}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {spinner}
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-12">
      {spinner}
    </div>
  )
}
