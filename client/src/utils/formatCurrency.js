/**
 * Format a number as a currency string.
 * @param {number} amount
 * @param {string} currency - ISO code e.g. 'INR', 'USD'
 */
export function formatCurrency(amount, currency = 'INR') {
  const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' }
  const symbol  = symbols[currency] || '₹'
  const n       = Number(amount) || 0
  return `${symbol}${n.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}
