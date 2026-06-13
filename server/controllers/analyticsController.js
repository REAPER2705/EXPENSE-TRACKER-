const path = require('path')
const { readJSON } = require('../utils/fileStorage')

const EXPENSES_FILE = path.join(__dirname, '../data/expenses.json')

// ── GET /api/analytics ─────────────────────────────────────────────────────────
const getAnalytics = (req, res, next) => {
  try {
    const allExpenses  = readJSON(EXPENSES_FILE)
    const userExpenses = allExpenses.filter((e) => e.userId === req.user.id)

    // ── 1. Category Breakdown ─────────────────────────────────────────────
    // { food: 1200, travel: 500, ... }
    const categoryBreakdown = userExpenses.reduce((acc, e) => {
      const cat = e.category || 'uncategorised'
      acc[cat] = (acc[cat] || 0) + Number(e.amount)
      return acc
    }, {})

    // ── 2. Monthly Expenses ───────────────────────────────────────────────
    // Group by "YYYY-MM", sort chronologically
    const monthlyMap = userExpenses.reduce((acc, e) => {
      // e.date is stored as "YYYY-MM-DD"
      const month = e.date.slice(0, 7)   // "YYYY-MM"
      acc[month] = (acc[month] || 0) + Number(e.amount)
      return acc
    }, {})

    // Sort keys chronologically and rebuild object
    const monthlyExpenses = Object.keys(monthlyMap)
      .sort()
      .reduce((acc, month) => {
        acc[month] = monthlyMap[month]
        return acc
      }, {})

    res.status(200).json({
      status: 'success',
      data: {
        categoryBreakdown,
        monthlyExpenses,
      },
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getAnalytics }
