/**
 * Format a date string to a readable format.
 * @param {string} dateStr  e.g. "2026-06-13"
 * @returns {string}        e.g. "13 Jun 2026"
 */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  // Guard against invalid dates
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  })
}

/** Returns today in YYYY-MM-DD format — useful as default for date inputs */
export function todayISO() {
  return new Date().toISOString().split('T')[0]
}
